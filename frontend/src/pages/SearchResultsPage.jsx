import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { productService } from '../services/productService';
import { Loader } from '../components/Loader';
import { EmptyState } from '../components/EmptyState';
import { Star, ShoppingCart, Filter, ChevronDown } from 'lucide-react';
import { useCart } from '../hooks/useCart';

const CATEGORIES = ['All', 'Laptops', 'Phones', 'Fashion', 'Shoes', 'Gaming', 'Accessories', 'Home & Living', 'Fitness', 'Beauty', 'Office'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest Arrivals' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
];
const FALLBACK_IMG = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800';

export const SearchResultsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useCart();

  const query = searchParams.get('q') || '';
  const currentCategory = searchParams.get('category') || 'All';
  const currentSort = searchParams.get('sort') || 'newest';
  const currentMinPrice = searchParams.get('minPrice') || '';
  const currentMaxPrice = searchParams.get('maxPrice') || '';
  const currentBrand = searchParams.get('brand') || '';
  const currentRating = searchParams.get('rating') || '';
  const currentInStock = searchParams.get('inStock') || '';
  const currentPage = Number(searchParams.get('page')) || 1;

  const [products, setProducts] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const [localMinPrice, setLocalMinPrice] = useState(currentMinPrice);
  const [localMaxPrice, setLocalMaxPrice] = useState(currentMaxPrice);
  const [localBrand, setLocalBrand] = useState(currentBrand);

  useEffect(() => {
    setLocalMinPrice(currentMinPrice);
    setLocalMaxPrice(currentMaxPrice);
    setLocalBrand(currentBrand);
  }, [currentMinPrice, currentMaxPrice, currentBrand]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localMinPrice !== currentMinPrice || localMaxPrice !== currentMaxPrice || localBrand !== currentBrand) {
        const newParams = new URLSearchParams(searchParams);
        if (localMinPrice) newParams.set('minPrice', localMinPrice);
        else newParams.delete('minPrice');

        if (localMaxPrice) newParams.set('maxPrice', localMaxPrice);
        else newParams.delete('maxPrice');

        if (localBrand) newParams.set('brand', localBrand);
        else newParams.delete('brand');

        newParams.delete('page');
        setSearchParams(newParams);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [localMinPrice, localMaxPrice, localBrand, currentMinPrice, currentMaxPrice, currentBrand, searchParams, setSearchParams]);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        setLoading(true);
        const params = { pageNumber: currentPage, pageSize: 12, sort: currentSort };
        if (query) params.keyword = query;
        if (currentCategory !== 'All') params.category = currentCategory;
        if (currentMinPrice) params.minPrice = currentMinPrice;
        if (currentMaxPrice) params.maxPrice = currentMaxPrice;
        if (currentBrand) params.brand = currentBrand;
        if (currentRating) params.rating = currentRating;
        if (currentInStock) params.inStock = currentInStock;

        const res = await productService.getProducts(params);
        setProducts(res.products || []);
        setTotalProducts(res.total || 0);
        setTotalPages(res.pages || 1);
      } catch (error) {
        console.error('Error fetching search results:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [query, currentCategory, currentSort, currentMinPrice, currentMaxPrice, currentBrand, currentRating, currentInStock, currentPage]);

  const updateFilters = (updates) => {
    const newParams = new URLSearchParams(searchParams);
    Object.keys(updates).forEach((key) => {
      if (updates[key] === null || updates[key] === 'All' || updates[key] === '' || (key === 'page' && updates[key] === 1)) {
        newParams.delete(key);
      } else {
        newParams.set(key, String(updates[key]));
      }
    });
    if (!('page' in updates)) {
      newParams.delete('page');
    }
    setSearchParams(newParams);
  };

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  const clearFilters = () => {
    setSearchParams(query ? new URLSearchParams(`q=${encodeURIComponent(query)}`) : new URLSearchParams());
    setLocalMinPrice('');
    setLocalMaxPrice('');
    setLocalBrand('');
  };

  return (
    <div className="py-10 sm:py-14 bg-slate-50 min-h-[80vh]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-heading font-bold tracking-tight text-text-main">
              {query ? `Results for "${query}"` : currentCategory !== 'All' ? currentCategory : 'All Products'}
            </h1>
            <p className="text-neutral-500 mt-1.5 font-body text-sm">
              Showing {products.length} of {totalProducts} {totalProducts === 1 ? 'item' : 'items'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50"
            >
              <Filter size={16} aria-hidden="true" /> Filters
            </button>
            <div className="relative">
              <label htmlFor="search-sort" className="visually-hidden">Sort results</label>
              <select
                id="search-sort"
                value={currentSort}
                onChange={(e) => updateFilters({ sort: e.target.value })}
                className="appearance-none bg-none bg-white border border-slate-200 rounded-lg pl-4 pr-10 py-2 text-sm font-medium hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-black/15 transition-all cursor-pointer"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Sidebar Filters */}
          <aside aria-label="Search filters" className={`w-full lg:w-64 shrink-0 space-y-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-heading font-semibold text-text-main text-lg">Filters</h2>
                {(currentCategory !== 'All' || currentMinPrice || currentMaxPrice || currentBrand || currentRating || currentInStock) && (
                  <button type="button" onClick={clearFilters} className="text-xs text-black font-semibold hover:underline">
                    Clear all
                  </button>
                )}
              </div>

              {/* Categories */}
              <fieldset className="mb-6">
                <legend className="text-xs font-semibold text-slate-900 mb-3 uppercase tracking-wider">Category</legend>
                <div className="space-y-2">
                  {CATEGORIES.map((cat) => (
                    <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="radio"
                        name="category"
                        checked={currentCategory === cat}
                        onChange={() => updateFilters({ category: cat })}
                        className="w-4 h-4 accent-black border-slate-300"
                      />
                      <span className={`text-sm tracking-wide transition-colors ${currentCategory === cat ? 'text-black font-semibold' : 'text-slate-600 group-hover:text-black'}`}>
                        {cat}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* Price Range */}
              <div className="mb-6">
                <p className="text-xs font-semibold text-slate-900 mb-3 uppercase tracking-wider">Price Range</p>
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <label htmlFor="min-price" className="visually-hidden">Minimum price</label>
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                    <input
                      id="min-price"
                      type="number"
                      min="0"
                      placeholder="Min"
                      className="w-full pl-6 pr-2 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-black/15 focus:border-black"
                      value={localMinPrice}
                      onChange={(e) => setLocalMinPrice(e.target.value)}
                    />
                  </div>
                  <span className="text-slate-400">-</span>
                  <div className="relative flex-1">
                    <label htmlFor="max-price" className="visually-hidden">Maximum price</label>
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                    <input
                      id="max-price"
                      type="number"
                      min="0"
                      placeholder="Max"
                      className="w-full pl-6 pr-2 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-black/15 focus:border-black"
                      value={localMaxPrice}
                      onChange={(e) => setLocalMaxPrice(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Brand */}
              <div>
                <label htmlFor="brand-filter" className="block text-xs font-semibold text-slate-900 mb-3 uppercase tracking-wider">
                  Brand Name
                </label>
                <input
                  id="brand-filter"
                  type="text"
                  placeholder="e.g. Apple, Nike"
                  value={localBrand}
                  onChange={(e) => setLocalBrand(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-black/15 focus:border-black"
                />
              </div>

              {/* Rating */}
              <fieldset className="mt-6">
                <legend className="text-xs font-semibold text-slate-900 mb-3 uppercase tracking-wider">Rating</legend>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map((rating) => (
                    <label key={rating} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="radio"
                        name="rating"
                        checked={currentRating === String(rating)}
                        onChange={() => updateFilters({ rating: String(rating) })}
                        className="w-4 h-4 accent-black border-slate-300"
                      />
                      <span className={`text-sm tracking-wide transition-colors flex items-center gap-1 ${currentRating === String(rating) ? 'text-black font-semibold' : 'text-slate-600 group-hover:text-black'}`}>
                        {rating}
                        <Star className="text-amber-400 fill-amber-400" size={12} aria-hidden="true" />
                        &amp; Up
                      </span>
                    </label>
                  ))}
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="radio"
                      name="rating"
                      checked={!currentRating}
                      onChange={() => updateFilters({ rating: '' })}
                      className="w-4 h-4 accent-black border-slate-300"
                    />
                    <span className={`text-sm tracking-wide transition-colors ${!currentRating ? 'text-black font-semibold' : 'text-slate-600 group-hover:text-black'}`}>
                      Any Rating
                    </span>
                  </label>
                </div>
              </fieldset>

              {/* Availability */}
              <div className="mt-6">
                <p className="text-xs font-semibold text-slate-900 mb-3 uppercase tracking-wider">Availability</p>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={currentInStock === 'true'}
                    onChange={(e) => updateFilters({ inStock: e.target.checked ? 'true' : '' })}
                    className="w-4 h-4 accent-black border-slate-300 rounded"
                  />
                  <span className={`text-sm tracking-wide transition-colors ${currentInStock === 'true' ? 'text-black font-semibold' : 'text-slate-600 group-hover:text-black'}`}>
                    In Stock Only
                  </span>
                </label>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <section aria-label="Search results" className="flex-1 w-full">
            {loading ? (
              <div className="py-20 flex justify-center"><Loader size="lg" /></div>
            ) : products.length > 0 ? (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                  {products.map((product) => {
                    const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;
                    const displayPrice = hasDiscount ? product.discountPrice : product.price;

                    return (
                      <div
                        key={product._id}
                        className="bg-white rounded-2xl p-3 shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-slate-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-0.5 transition-all duration-300"
                      >
                        <Link to={`/product/${product._id}`} className="group block">
                          <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-[#F8F9FA] mb-3.5">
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
                              className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md text-slate-900 w-10 h-10 rounded-full flex items-center justify-center opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:translate-y-2 lg:group-hover:translate-y-0 transition-all duration-300 shadow-lg hover:bg-black hover:text-white border border-black/5 disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                              <ShoppingCart size={16} strokeWidth={2} aria-hidden="true" />
                            </button>
                          </div>
                          <div className="px-1">
                            <p className="text-[11px] font-medium text-slate-500 uppercase tracking-widest mb-1">{product.brand}</p>
                            <h3 className="text-[15px] font-heading font-medium text-slate-900 line-clamp-2 leading-snug mb-2 group-hover:text-black transition-colors">
                              {product.name}
                            </h3>
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-baseline gap-2">
                                <span className="text-base font-semibold text-slate-900">${displayPrice.toFixed(2)}</span>
                                {hasDiscount && (
                                  <span className="text-xs text-slate-400 line-through">${product.price.toFixed(2)}</span>
                                )}
                              </div>
                              <div className="flex items-center gap-1 bg-slate-50 px-2 py-0.5 rounded-full border border-slate-100">
                                <Star className="text-amber-400 fill-amber-400" size={10} aria-hidden="true" />
                                <span className="text-[11px] font-semibold text-slate-700">{product.averageRating}</span>
                              </div>
                            </div>
                          </div>
                        </Link>
                      </div>
                    );
                  })}
                </div>

                {totalPages > 1 && (
                  <nav aria-label="Search pagination" className="mt-10 flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => updateFilters({ page: Math.max(1, currentPage - 1) })}
                      disabled={currentPage <= 1}
                      className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 disabled:opacity-40"
                    >
                      Previous
                    </button>
                    <span className="text-sm text-slate-600">Page {currentPage} of {totalPages}</span>
                    <button
                      type="button"
                      onClick={() => updateFilters({ page: Math.min(totalPages, currentPage + 1) })}
                      disabled={currentPage >= totalPages}
                      className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 disabled:opacity-40"
                    >
                      Next
                    </button>
                  </nav>
                )}
              </>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-100 p-12 flex items-center justify-center">
                <EmptyState
                  title="No matches found"
                  description="Try adjusting your filters, searching for a different keyword, or checking for typos."
                />
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
