import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCart } from '../hooks/useCart';

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800';

export const ProductCarousel = ({ title, products = [], loading = false }) => {
  const { addToCart } = useCart();
  const trackRef = useRef(null);

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  const scrollByAmount = (dir) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section>
      {title && (
        <div className="flex items-end justify-between mb-10 gap-4">
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.02em] text-neutral-950">
            {title}
          </h2>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollByAmount(-1)}
                aria-label={`Scroll ${title} left`}
                className="w-9 h-9 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-700 hover:bg-neutral-100 transition-colors"
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount(1)}
                aria-label={`Scroll ${title} right`}
                className="w-9 h-9 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-700 hover:bg-neutral-100 transition-colors"
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
            <Link
              to="/products"
              className="text-sm font-medium text-neutral-500 hover:text-black transition-colors hidden sm:block"
            >
              View all →
            </Link>
          </div>
        </div>
      )}

      <div
        ref={trackRef}
        className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-4 hide-scrollbar -mx-1 px-1"
      >
        {loading ? (
          [...Array(4)].map((_, i) => (
            <div
              key={i}
              className="snap-start min-w-[260px] sm:min-w-[290px] rounded-2xl bg-neutral-100 animate-pulse aspect-[3/4]"
            />
          ))
        ) : (
          products.map((product) => {
            const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;
            const displayPrice = hasDiscount ? product.discountPrice : product.price;
            return (
              <div
                key={product._id}
                className="snap-start min-w-[260px] sm:min-w-[290px] max-w-[290px] shrink-0"
              >
                <Link
                  to={`/product/${product._id}`}
                  className="group block"
                >
                  {/* Image */}
                  <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-neutral-100 mb-4">
                    <img
                      src={product.images?.[0]?.url || FALLBACK_IMG}
                      alt={product.name}
                      onError={(e) => {
                        if (e.currentTarget.src !== FALLBACK_IMG) e.currentTarget.src = FALLBACK_IMG;
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <button
                      type="button"
                      onClick={(e) => handleAddToCart(e, product)}
                      disabled={product.totalStock === 0}
                      aria-label={`Add ${product.name} to cart`}
                      className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm text-black w-10 h-10 rounded-full flex items-center justify-center opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:translate-y-2 lg:group-hover:translate-y-0 focus-visible:opacity-100 focus-visible:translate-y-0 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:bg-black hover:text-white"
                    >
                      <ShoppingCart size={16} aria-hidden="true" />
                    </button>
                    {product.totalStock === 0 && (
                      <div className="absolute top-3 left-3 bg-black text-white text-[10px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                        Sold out
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div>
                    <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">
                      {product.brand}
                    </p>
                    <h3 className="text-sm font-medium text-black line-clamp-2 mb-2 group-hover:text-neutral-600 transition-colors">
                      {product.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="text-sm font-semibold text-black">
                          ${displayPrice.toFixed(2)}
                        </span>
                        {hasDiscount && (
                          <span className="text-xs text-neutral-400 line-through">
                            ${product.price.toFixed(2)}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <Star
                          className="text-amber-400 fill-amber-400"
                          size={12}
                          aria-hidden="true"
                        />
                        <span className="text-xs text-neutral-600">
                          {product.averageRating}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
};
