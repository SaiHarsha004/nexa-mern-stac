import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../hooks/useCart';

export const ProductCarousel = ({ title, products = [], loading = false }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  return (
    <section>
      {title && (
        <div className="flex items-end justify-between mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.02em]">
            {title}
          </h2>
          <Link
            to="/products"
            className="text-sm font-medium text-neutral-400 hover:text-black transition-colors hidden sm:block"
          >
            View all →
          </Link>
        </div>
      )}

      <div className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-4 hide-scrollbar -mx-1 px-1">
        {loading ? (
          [...Array(4)].map((_, i) => (
            <div
              key={i}
              className="snap-start min-w-[280px] sm:min-w-[300px] rounded-2xl bg-neutral-100 animate-pulse aspect-[3/4]"
            />
          ))
        ) : (
          products.map((product, i) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="snap-start min-w-[280px] sm:min-w-[300px]"
            >
              <Link
                to={`/product/${product._id}`}
                className="group block"
              >
                {/* Image */}
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-neutral-100 mb-5">
                  <img
                    src={product.images?.[0]?.url || 'https://via.placeholder.com/300'}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  {/* Quick add */}
                  <button
                    onClick={(e) => handleAddToCart(e, product)}
                    disabled={product.totalStock === 0}
                    className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm text-black w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-lg hover:bg-black hover:text-white"
                  >
                    <ShoppingCart size={16} />
                  </button>
                  {product.totalStock === 0 && (
                    <div className="absolute top-3 left-3 bg-black text-white text-[10px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                      Sold out
                    </div>
                  )}
                </div>

                {/* Info */}
                <div>
                  <p className="text-xs text-neutral-400 uppercase tracking-wider mb-1">
                    {product.brand}
                  </p>
                  <h3 className="text-sm font-medium text-black line-clamp-2 mb-2 group-hover:text-neutral-600 transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold">
                      ${product.price.toFixed(2)}
                    </span>
                    <div className="flex items-center gap-1">
                      <Star
                        className="text-amber-400 fill-amber-400"
                        size={12}
                      />
                      <span className="text-xs text-neutral-500">
                        {product.averageRating}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))
        )}
      </div>
    </section>
  );
};
