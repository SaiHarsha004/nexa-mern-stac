import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { productService } from '../services/productService';
import { ProductGallery } from '../components/ProductGallery';
import { VariantSelector } from '../components/VariantSelector';
import { Button } from '../components/Button';
import { useCart } from '../hooks/useCart';
import { Loader } from '../components/Loader';
import { Star, ShoppingCart, Truck, ShieldCheck, Heart } from 'lucide-react';
import { toast } from 'react-toastify';

export const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState({ color: '', size: '' });
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await productService.getProductById(id);
        setProduct(res.product);
        if (res.product.variants?.length > 0) {
          // preselect first variant
          const firstAvailable = res.product.variants.find(v => v.stock > 0) || res.product.variants[0];
          setSelectedVariant({ color: firstAvailable.color, size: firstAvailable.size });
        }
      } catch (error) {
        toast.error('Failed to load product details');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader size="xl" /></div>;
  if (!product) return <div className="text-center py-20">Product not found</div>;

  // Determine stock based on selected variant
  let currentStock = product.totalStock;
  if (product.variants?.length > 0) {
    const variant = product.variants.find(v => v.color === selectedVariant.color && v.size === selectedVariant.size);
    if (variant) currentStock = variant.stock;
  }

  const handleAddToCart = () => {
    addToCart(product, qty, selectedVariant);
    toast.success('Added to cart!');
  };

  return (
    <div className="max-w-7xl mx-auto bg-surface p-4 sm:p-6 lg:p-8 rounded-2xl shadow-sm border border-slate-100">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        
        {/* Left: Gallery */}
        <div className="w-full">
          <ProductGallery images={product.images} />
        </div>

        {/* Right: Details */}
        <div className="flex flex-col">
          <div className="mb-6">
            <span className="text-primary font-semibold text-sm tracking-wider uppercase mb-2 block font-body">
              {product.brand}
            </span>
            <h1 className="text-3xl sm:text-4xl font-heading font-bold text-text-main mb-4 leading-tight">
              {product.name}
            </h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 bg-slate-50 px-3 py-1 rounded-full border border-slate-200">
                <Star className="text-amber-400 fill-amber-400" size={16} />
                <span className="font-semibold text-slate-800 text-sm">{product.averageRating}</span>
                <span className="text-slate-500 text-sm">({product.numOfReviews} reviews)</span>
              </div>
              <span className="text-sm font-medium text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                In Stock
              </span>
            </div>
          </div>

          <div className="text-3xl font-heading font-bold text-text-main mb-6">
            ${product.price.toFixed(2)}
          </div>

          <p className="text-slate-600 font-body leading-relaxed mb-6">
            {product.description}
          </p>

          <VariantSelector 
            variants={product.variants} 
            selectedVariant={selectedVariant} 
            onSelect={setSelectedVariant} 
          />

          {/* Add to Cart Section */}
          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center border border-slate-300 rounded-lg p-1 bg-white">
              <button 
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors"
                disabled={qty <= 1}
              >
                -
              </button>
              <span className="w-10 text-center font-medium font-body">{qty}</span>
              <button 
                onClick={() => setQty(Math.min(currentStock, qty + 1))}
                className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors"
                disabled={qty >= currentStock}
              >
                +
              </button>
            </div>

            <Button 
              size="lg" 
              className="flex-1 py-4 text-lg shadow-xl shadow-primary/20 flex items-center justify-center gap-2"
              onClick={handleAddToCart}
              disabled={currentStock === 0}
            >
              <ShoppingCart size={20} />
              {currentStock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </Button>
            
            <button className="w-14 h-14 rounded-lg flex items-center justify-center border border-slate-300 text-slate-400 hover:text-rose-500 hover:bg-rose-50 hover:border-rose-200 transition-all">
              <Heart size={24} />
            </button>
          </div>

          {/* Guarantees */}
          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3 text-slate-600">
              <div className="bg-slate-100 p-2 rounded-full"><Truck size={20} className="text-primary" /></div>
              <span className="text-sm font-medium">Free Shipping & Returns</span>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <div className="bg-slate-100 p-2 rounded-full"><ShieldCheck size={20} className="text-primary" /></div>
              <span className="text-sm font-medium">2 Year Extended Warranty</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
