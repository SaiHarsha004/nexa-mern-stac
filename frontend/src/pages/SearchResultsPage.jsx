import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { productService } from '../services/productService';
import { Loader } from '../components/Loader';
import { EmptyState } from '../components/EmptyState';
import { Star, ShoppingCart, Filter, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../hooks/useCart';

const CATEGORIES = ['All', 'Laptops', 'Phones', 'Fashion', 'Shoes', 'Gaming', 'Accessories', 'Home & Living', 'Fitness', 'Beauty', 'Office'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest Arrivals' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
];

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

  const [products, setProducts] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);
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
        
        setSearchParams(newParams);
      }
    }, 600);
    return () => clearTimeout(timer);
  }, [localMinPrice, localMaxPrice, localBrand, currentMinPrice, currentMaxPrice, currentBrand, searchParams, setSearchParams]);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        setLoading(true);
        const params = { pageSize: 24, sort: currentSort };
        if (query) params.keyword = query;
        if (currentCategory !== 'All') params.category = currentCategory;
        if (currentMinPrice) params.minPrice = currentMinPrice;
        if (currentMaxPrice) params.maxPrice = currentMaxPrice;
        if (currentBrand) params.brand = currentBrand;
        if (currentRating) params.rating = currentRating;
        if (currentInStock) params.inStock = currentInStock;

        const res = await productService.getProducts(params);
        setProducts(res.products);
        setTotalProducts(res.total);
      } catch (error) {
        console.error('Error fetching search results:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [query, currentCategory, currentSort, currentMinPrice, currentMaxPrice, currentBrand, currentRating, currentInStock]);

  const updateFilters = (updates) => {
    const newParams = new URLSearchParams(searchParams);
    Object.keys(updates).forEach(key => {
      if (updates[key] === null || updates[key] === 'All' || updates[key] === '') {
        newParams.delete(key);
      } else {
        newParams.set(key, updates[key]);
      }
    });
    setSearchParams(newParams);
  };

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  const clearFilters = () => {
    setSearchParams(query ? new URLSearchParams(`q=${query}`) : new URLSearchParams());
    setLocalMinPrice('');
    setLocalMaxPrice('');
    setLocalBrand('');
  };

  return (
    <div className="pt-24 pb-16 bg-slate-50 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-heading font-bold tracking-tight text-text-main">
              {query ? `Results for "${query}"` : 'All Products'}
            </h1>
            <p className="text-neutral-500 mt-2 font-body">
              Showing {products.length} of {totalProducts} items
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50"
            >
              <Filter size={16} /> Filters
            </button>
            <div className="relative">
              <select
                value={currentSort}
                onChange={(e) => updateFilters({ sort: e.target.value })}
                className="appearance-none bg-white border border-slate-200 rounded-lg pl-4 pr-10 py-2 text-sm font-medium hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer"
              >
                {SORT_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className={`lg:w-64 shrink-0 space-y-8 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading font-semibold text-text-main text-lg">Filters</h3>
                {(currentCategory !== 'All' || currentMinPrice || currentMaxPrice || currentBrand || currentRating || currentInStock) && (
                  <button onClick={clearFilters} className="text-xs text-primary font-medium hover:underline">Clear all</button>
                )}
              </div>

              {/* Categories */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-slate-900 mb-3 uppercase tracking-wider">Category</h4>
                <div className="space-y-2">
                  {CATEGORIES.map(cat => (
                    <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="radio"
                        name="category"
                        checked={currentCategory === cat}
                        onChange={() => updateFilters({ category: cat })}
                        className="w-4 h-4 text-primary focus:ring-primary border-slate-300 rounded-full"
                      />
                      <span className={`text-sm tracking-wide transition-colors ${currentCategory === cat ? 'text-primary font-medium' : 'text-slate-600 group-hover:text-black'}`}>
                        {cat}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-slate-900 mb-3 uppercase tracking-wider">Price Range</h4>
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                    <input 
                      type="number" 
                      placeholder="Min" 
                      className="w-full pl-6 pr-2 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-primary disabled:opacity-50"
                      value={localMinPrice}
                      onChange={(e) => setLocalMinPrice(e.target.value)}
                    />
                  </div>
                  <span className="text-slate-400">-</span>
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                    <input 
                      type="number" 
                      placeholder="Max" 
                      className="w-full pl-6 pr-2 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-primary disabled:opacity-50"
                      value={localMaxPrice}
                      onChange={(e) => setLocalMaxPrice(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Brand (Simple Text for now) */}
              <div>
                <h4 className="text-sm font-medium text-slate-900 mb-3 uppercase tracking-wider">Brand Name</h4>
                <input 
                  type="text" 
                  placeholder="e.g. Apple, Nike" 
                  value={localBrand}
                  onChange={(e) => setLocalBrand(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-primary"
                />
              </div>

              {/* Rating */}
              <div className="mt-6">
                <h4 className="text-sm font-medium text-slate-900 mb-3 uppercase tracking-wider">Rating</h4>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map(rating => (
                    <label key={rating} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="radio"
                        name="rating"
                        checked={currentRating === String(rating)}
                        onChange={() => updateFilters({ rating: String(rating) })}
                        className="w-4 h-4 text-primary focus:ring-primary border-slate-300 rounded-full"
                      />
                      <span className={`text-sm tracking-wide transition-colors flex items-center gap-1 ${currentRating === String(rating) ? 'text-primary font-medium' : 'text-slate-600 group-hover:text-black'}`}>
                        {rating} 
                        <Star className="text-amber-400 fill-amber-400" size={12} />
                        & Up
                      </span>
                    </label>
                  ))}
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="radio"
                      name="rating"
                      checked={!currentRating}
                      onChange={() => updateFilters({ rating: '' })}
                      className="w-4 h-4 text-primary focus:ring-primary border-slate-300 rounded-full"
                    />
                    <span className={`text-sm tracking-wide transition-colors flex items-center gap-1 ${!currentRating ? 'text-primary font-medium' : 'text-slate-600 group-hover:text-black'}`}>
                      Any Rating
                    </span>
                  </label>
                </div>
              </div>

              {/* Availability */}
              <div className="mt-6">
                <h4 className="text-sm font-medium text-slate-900 mb-3 uppercase tracking-wider">Availability</h4>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={currentInStock === 'true'}
                      onChange={(e) => updateFilters({ inStock: e.target.checked ? 'true' : '' })}
                      className="w-4 h-4 text-primary focus:ring-primary border-slate-300 rounded"
                    />
                    <span className={`text-sm tracking-wide transition-colors ${currentInStock === 'true' ? 'text-primary font-medium' : 'text-slate-600 group-hover:text-black'}`}>
                      In Stock Only
                    </span>
                  </label>
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            {loading ? (
              <div className="py-20 flex justify-center"><Loader size="lg" /></div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                {products.map((product, i) => (
                  <motion.div
                    key={product._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="bg-white rounded-2xl p-3 shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-slate-100/50 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 transition-all duration-300"
                  >
                    <Link to={`/product/${product._id}`} className="group block">
                      <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-[#F8F9FA] mb-4">
                        <img
                          src={product.images?.[0]?.url || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80'}
                          alt={product.name}
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 mix-blend-multiply"
                          loading="lazy"
                        />
                        <button
                          onClick={(e) => handleAddToCart(e, product)}
                          disabled={product.totalStock === 0}
                          className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md text-slate-800 w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-xl hover:bg-black hover:text-white border border-black/5 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <ShoppingCart size={16} strokeWidth={2} />
                        </button>
                      </div>
                      <div className="px-1">
                        <p className="text-[11px] font-medium text-slate-400 uppercase tracking-widest mb-1">{product.brand}</p>
                        <h3 className="text-[15px] font-heading font-medium text-slate-900 line-clamp-2 leading-snug mb-2 group-hover:text-primary transition-colors">{product.name}</h3>
                        <div className="flex items-center justify-between">
                          <div className="flex items-baseline gap-2">
                            <span className="text-base font-semibold text-slate-900">${product.price.toFixed(2)}</span>
                            {product.discountPrice > 0 && (
                              <span className="text-xs text-slate-400 line-through">${product.discountPrice}</span>
                            )}
                          </div>
                          <div className="flex items-center gap-1 bg-slate-50 px-2 py-0.5 rounded-full border border-slate-100">
                            <Star className="text-amber-400 fill-amber-400" size={10} />
                            <span className="text-[11px] font-semibold text-slate-700">{product.averageRating}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-100 p-12 h-full flex items-center justify-center">
                <EmptyState 
                  title="No matches found" 
                  description="Try adjusting your filters, searching for a different keyword, or checking for typos." 
                />
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};
