import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { productService } from '../services/productService';
import { ProductGallery } from '../components/ProductGallery';
import { VariantSelector } from '../components/VariantSelector';
import { Button } from '../components/Button';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { Loader } from '../components/Loader';
import { Star, ShoppingCart, Truck, ShieldCheck, Heart, Clock, Package } from 'lucide-react';
import { toast } from 'react-toastify';

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800';

export const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user, toggleWishlist } = useAuth();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState({ color: '', size: '' });
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await productService.getProductById(id);
        setProduct(res.product);
        setQty(1);
        if (res.product.variants?.length > 0) {
          const firstAvailable = res.product.variants.find((v) => v.stock > 0) || res.product.variants[0];
          setSelectedVariant({ color: firstAvailable.color, size: firstAvailable.size });
        }
        try {
          const related = await productService.getProducts({ category: res.product.category, pageSize: 5 });
          setRelatedProducts((related.products || []).filter((p) => p._id !== id));
        } catch {
          /* ignore */
        }
      } catch {
        toast.error('Failed to load product details');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) return <div className="min-h-[70vh] flex items-center justify-center"><Loader size="xl" /></div>;
  if (!product) return <div className="text-center py-20 text-neutral-600">Product not found</div>;

  let currentStock = product.totalStock;
  if (product.variants?.length > 0) {
    const variant = product.variants.find((v) => v.color === selectedVariant.color && v.size === selectedVariant.size);
    if (variant) currentStock = variant.stock;
  }

  const hasDiscount = Boolean(product.discountPrice && product.discountPrice > 0 && product.discountPrice < product.price);
  const savings = hasDiscount ? Math.round(((product.price - product.discountPrice) / product.price) * 100) : 0;
  const displayPrice = hasDiscount ? product.discountPrice : product.price;

  const wishlisted = Boolean(
    user?.wishlist?.some((item) => (typeof item === 'string' ? item === product._id : item._id === product._id))
  );

  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 5);
  const deliveryStr = deliveryDate.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

  const handleAddToCart = () => {
    addToCart(product, qty, product.variants?.length > 0 ? selectedVariant : undefined);
  };

  const handleWishlistToggle = async () => {
    if (!user) {
      toast.info('Sign in to save items to your wishlist');
      navigate('/login');
      return;
    }
    try {
      const res = await toggleWishlist(product._id);
      toast.success(res.wishlisted ? 'Added to wishlist' : 'Removed from wishlist');
    } catch {
      toast.error('Could not update wishlist');
    }
  };

  const stockLabel = currentStock === 0
    ? { text: 'Out of Stock', cls: 'text-red-600 bg-red-50 border-red-100' }
    : currentStock <= 5
      ? { text: `Only ${currentStock} left`, cls: 'text-amber-700 bg-amber-50 border-amber-200' }
      : { text: 'In Stock', cls: 'text-emerald-700 bg-emerald-50 border-emerald-200' };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="bg-white p-5 sm:p-8 lg:p-10 rounded-2xl shadow-sm border border-slate-100">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-start">
          <div className="w-full"><ProductGallery images={product.images} /></div>

          <div className="flex flex-col">
            <div className="mb-5">
              <span className="text-neutral-500 font-semibold text-xs tracking-[0.18em] uppercase mb-2 block">
                {product.brand} · {product.category}
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-text-main mb-4 leading-tight">{product.name}</h1>
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1 rounded-full border border-slate-200">
                  <Star className="text-amber-400 fill-amber-400" size={16} aria-hidden="true" />
                  <span className="font-semibold text-slate-800 text-sm">{product.averageRating}</span>
                  <span className="text-slate-500 text-sm">({product.numOfReviews} reviews)</span>
                </div>
                <span className={`text-sm font-medium px-3 py-1 rounded-full border ${stockLabel.cls}`}>
                  {stockLabel.text}
                </span>
              </div>
            </div>

            {/* Price with discount */}
            <div className="mb-5 flex items-baseline gap-3">
              <span className="text-3xl font-bold text-text-main">${displayPrice.toFixed(2)}</span>
              {hasDiscount && (
                <>
                  <span className="text-xl text-slate-400 line-through">${product.price.toFixed(2)}</span>
                  <span className="text-sm font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                    Save {savings}%
                  </span>
                </>
              )}
            </div>

            <p className="text-slate-600 leading-relaxed mb-6">{product.description}</p>

            {product.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {product.tags.map((tag, i) => (
                  <span key={i} className="text-xs bg-slate-100 text-slate-700 px-3 py-1 rounded-full capitalize">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <VariantSelector variants={product.variants} selectedVariant={selectedVariant} onSelect={setSelectedVariant} />

            <div className="flex items-center gap-3 sm:gap-4 mb-6">
              <div className="flex items-center border border-slate-300 rounded-full p-1 bg-white">
                <button
                  type="button"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  aria-label="Decrease quantity"
                  className="w-9 h-9 flex items-center justify-center text-slate-600 hover:text-black transition-colors disabled:opacity-40"
                  disabled={qty <= 1}
                >
                  -
                </button>
                <span className="w-9 text-center font-semibold text-sm">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty(Math.min(currentStock || 1, qty + 1))}
                  aria-label="Increase quantity"
                  className="w-9 h-9 flex items-center justify-center text-slate-600 hover:text-black transition-colors disabled:opacity-40"
                  disabled={qty >= currentStock}
                >
                  +
                </button>
              </div>
              <Button
                type="button"
                className="flex-1 py-3.5 text-base shadow-lg flex items-center justify-center gap-2"
                onClick={handleAddToCart}
                disabled={currentStock === 0}
              >
                <ShoppingCart size={18} aria-hidden="true" />
                {currentStock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </Button>
              <button
                type="button"
                onClick={handleWishlistToggle}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                aria-pressed={wishlisted}
                className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all shrink-0 ${
                  wishlisted
                    ? 'border-rose-300 bg-rose-50 text-rose-500'
                    : 'border-slate-300 text-slate-500 hover:text-rose-500 hover:bg-rose-50 hover:border-rose-200'
                }`}
              >
                <Heart size={20} fill={wishlisted ? 'currentColor' : 'none'} aria-hidden="true" />
              </button>
            </div>

            {/* Delivery Estimate */}
            <div className="bg-slate-50 rounded-xl p-4 mb-6 flex items-center gap-3">
              <Clock size={20} className="text-neutral-800 flex-shrink-0" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-slate-800">Estimated Delivery</p>
                <p className="text-sm text-slate-500">
                  Get it by <span className="font-semibold text-slate-700">{deliveryStr}</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-2.5 text-slate-600">
                <div className="bg-slate-100 p-2 rounded-full"><Truck size={18} className="text-neutral-900" aria-hidden="true" /></div>
                <span className="text-xs font-medium">Free Shipping &amp; Returns</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-600">
                <div className="bg-slate-100 p-2 rounded-full"><ShieldCheck size={18} className="text-neutral-900" aria-hidden="true" /></div>
                <span className="text-xs font-medium">2 Year Warranty</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-600">
                <div className="bg-slate-100 p-2 rounded-full"><Package size={18} className="text-neutral-900" aria-hidden="true" /></div>
                <span className="text-xs font-medium">Eco Packaging</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-bold text-text-main mb-6">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {relatedProducts.slice(0, 4).map((p) => {
              const pHasDiscount = Boolean(p.discountPrice && p.discountPrice > 0 && p.discountPrice < p.price);
              const pDisplayPrice = pHasDiscount ? p.discountPrice : p.price;
              return (
                <Link
                  key={p._id}
                  to={`/product/${p._id}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-lg transition-shadow"
                >
                  <div className="aspect-square overflow-hidden bg-slate-50">
                    <img
                      src={p.images?.[0]?.url || FALLBACK_IMG}
                      alt={p.name}
                      onError={(e) => {
                        if (e.currentTarget.src !== FALLBACK_IMG) e.currentTarget.src = FALLBACK_IMG;
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">{p.brand}</p>
                    <h3 className="font-medium text-text-main text-sm line-clamp-2 mb-2">{p.name}</h3>
                    <div className="flex items-baseline gap-2">
                      <span className="font-bold text-text-main">${pDisplayPrice.toFixed(2)}</span>
                      {pHasDiscount && <span className="text-xs text-slate-400 line-through">${p.price.toFixed(2)}</span>}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
