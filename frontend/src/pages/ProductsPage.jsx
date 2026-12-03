import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { productService } from '../services/productService';
import { EmptyState } from '../components/ui/EmptyState';
import { SkeletonCard } from '../components/ui/SkeletonCard';
import { Star, ShoppingCart, ChevronDown } from 'lucide-react';
import { useCart } from '../hooks/useCart';

const CATEGORIES = [
  'All',
  'Laptops',
  'Phones',
  'Audio',
  'Wearables',
  'Cameras',
  'Gaming',
  'Fashion',
  'Shoes',
  'Accessories',
  'Home & Living',
  'Fitness',
  'Beauty',
  'Office',
];

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest Arrivals' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
];

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800';

export const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || 'All';
  const sort = searchParams.get('sort') || 'newest';
  const page = Number(searchParams.get('page')) || 1;
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        setLoading(true);
        const params = { pageNumber: page, pageSize: 12, sort };
        if (category && category !== 'All') params.category = category;
        const res = await productService.getProducts(params);
        setProducts(res.products || []);
        setTotal(res.total || 0);
        setTotalPages(res.pages || 1);
      } catch (error) {
        console.error('Error fetching products', error);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [category, sort, page]);

  const updateQuery = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, val]) => {
      if (!val || val === 'All' || (key === 'page' && val === 1)) {
        next.delete(key);
      } else {
        next.set(key, String(val));
      }
    });
    setSearchParams(next);
  };

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <div className="py-10 sm:py-14 bg-white min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header & Sort */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.02em] capitalize text-neutral-950">
              {category !== 'All' ? category : 'All Products'}
            </h1>
            <p className="text-neutral-500 mt-2 text-sm">
              {loading ? 'Loading catalog...' : `Showing ${products.length} of ${total} ${total === 1 ? 'item' : 'items'}`}
            </p>
          </div>

          <div className="relative self-start sm:self-auto">
            <label htmlFor="products-sort" className="visually-hidden">Sort products</label>
            <select
              id="products-sort"
              value={sort}
              onChange={(e) => updateQuery({ sort: e.target.value, page: 1 })}
              className="appearance-none bg-none bg-white border border-neutral-200 rounded-full pl-4 pr-10 py-2.5 text-sm font-medium text-neutral-800 hover:border-neutral-400 focus:outline-none focus:ring-2 focus:ring-black/15 cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <ChevronDown size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none" aria-hidden="true" />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-10 hide-scrollbar" role="navigation" aria-label="Product categories">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                type="button"
                key={cat}
                onClick={() => updateQuery({ category: cat, page: 1 })}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-black text-white'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : products.length > 0 ? (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
              {products.map((product) => {
                const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;
                const displayPrice = hasDiscount ? product.discountPrice : product.price;

                return (
                  <div key={product._id} className="group relative flex flex-col">
                    <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-neutral-100 mb-3.5">
                      <img
                        src={product.images?.[0]?.url || FALLBACK_IMG}
                        alt={product.name}
                        onError={(e) => {
                          if (e.currentTarget.src !== FALLBACK_IMG) e.currentTarget.src = FALLBACK_IMG;
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                      <button
                        type="button"
                        onClick={(e) => handleAddToCart(e, product)}
                        disabled={product.totalStock === 0}
                        aria-label={`Add ${product.name} to cart`}
                        className="absolute bottom-3 right-3 z-20 bg-white/95 backdrop-blur-sm text-black w-10 h-10 rounded-full flex items-center justify-center opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:translate-y-2 lg:group-hover:translate-y-0 focus-visible:opacity-100 focus-visible:translate-y-0 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:bg-black hover:text-white"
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
                      <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">{product.brand}</p>
                      <h2 className="text-sm font-medium text-black line-clamp-2 mb-2 group-hover:text-neutral-600 transition-colors">
                        <Link to={`/product/${product._id}`} className="focus:outline-none">
                          <span className="absolute inset-0 z-10" aria-hidden="true" />
                          {product.name}
                        </Link>
                      </h2>
                      <div className="mt-auto flex items-center justify-between pt-1">
                        <div className="flex items-baseline gap-2">
                          <span className="text-sm font-semibold text-black">${displayPrice.toFixed(2)}</span>
                          {hasDiscount && (
                            <span className="text-xs text-neutral-400 line-through">${product.price.toFixed(2)}</span>
                          )}
                        </div>
                        <div className="flex items-center gap-1" aria-label={`Rating: ${product.averageRating} out of 5`}>
                          <Star className="text-amber-400 fill-amber-400" size={12} aria-hidden="true" />
                          <span className="text-xs text-neutral-600">{product.averageRating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {totalPages > 1 && (
              <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => updateQuery({ page: Math.max(1, page - 1) })}
                  disabled={page <= 1}
                  className="px-4 py-2 text-sm font-medium rounded-full border border-neutral-200 bg-white text-neutral-800 hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <span className="text-sm text-neutral-600 px-2">
                  Page {page} of {totalPages}
                </span>
                <button
                  type="button"
                  onClick={() => updateQuery({ page: Math.min(totalPages, page + 1) })}
                  disabled={page >= totalPages}
                  className="px-4 py-2 text-sm font-medium rounded-full border border-neutral-200 bg-white text-neutral-800 hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </nav>
            )}
          </>
        ) : (
          <EmptyState
            title="No products found"
            description="There are currently no products matching this filter."
            action={
              <button
                type="button"
                onClick={() => updateQuery({ category: 'All', page: 1 })}
                className="px-5 py-2.5 bg-black text-white rounded-full text-sm font-medium hover:bg-neutral-800"
              >
                View All Products
              </button>
            }
          />
        )}
      </div>
    </div>
  );
};
