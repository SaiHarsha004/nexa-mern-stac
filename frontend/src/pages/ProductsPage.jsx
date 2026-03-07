import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { productService } from '../services/productService';
import { Loader } from '../components/Loader';
import { EmptyState } from '../components/ui/EmptyState';
import { SkeletonCard } from '../components/ui/SkeletonCard';
import { Star, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../hooks/useCart';

export const ProductsPage = () => {
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category');
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        setLoading(true);
        const res = await productService.getProducts({ category, pageSize: 24 });
        setProducts(res.products);
      } catch (error) {
        console.error('Error fetching products', error);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [category]);

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.02em] capitalize">
            {category ? category : 'All Products'}
          </h1>
          <p className="text-neutral-500 mt-3">
            {loading ? 'Loading...' : `${products.length} ${products.length === 1 ? 'item' : 'items'}`}
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product, i) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group relative flex flex-col"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-neutral-100 mb-4">
                  <img
                    src={product.images?.[0]?.url || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800'}
                    alt={`Image of ${product.name}`}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <button
                    onClick={(e) => handleAddToCart(e, product)}
                    disabled={product.totalStock === 0}
                    aria-label={`Add ${product.name} to cart`}
                    className="absolute bottom-3 right-3 z-20 bg-white/90 backdrop-blur-sm text-black w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:bg-black hover:text-white focus:outline-none focus:ring-2 focus:ring-black focus:opacity-100 focus:translate-y-0"
                  >
                    <ShoppingCart size={16} aria-hidden="true" />
                  </button>
                  {product.totalStock === 0 && (
                    <div className="absolute top-3 left-3 z-20 bg-black text-white text-[10px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider" role="status">
                      Sold out
                    </div>
                  )}
                </div>
                <div className="flex flex-col flex-1">
                  <p className="text-xs text-neutral-400 uppercase tracking-wider mb-1">{product.brand}</p>
                  <h3 className="text-sm font-medium text-black line-clamp-2 mb-2 group-hover:text-neutral-600 transition-colors">
                    <Link to={`/product/${product._id}`} className="focus:outline-none">
                      <span className="absolute inset-0 z-10" aria-hidden="true" />
                      {product.name}
                    </Link>
                  </h3>
                  <div className="mt-auto flex items-center justify-between pt-2">
                    <span className="text-sm font-semibold">${product.price.toFixed(2)}</span>
                    <div className="flex items-center gap-1" aria-label={`Rating: ${product.averageRating} out of 5 stars`}>
                      <Star className="text-amber-400 fill-amber-400" size={12} aria-hidden="true" />
                      <span className="text-xs text-neutral-500">{product.averageRating}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <EmptyState title="No products found" description="There are currently no products in this category." />
        )}
      </div>
    </div>
  );
};
