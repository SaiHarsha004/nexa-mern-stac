import React, { useState, useEffect, useId, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { productService } from '../services/productService';

export const SearchBar = ({ onNavigate }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const navigate = useNavigate();
  const inputId = useId();
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('pointerdown', handleClickOutside);
    return () => document.removeEventListener('pointerdown', handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (query.trim().length > 1) {
        try {
          const res = await productService.getProducts({ keyword: query, pageSize: 5 });
          setSuggestions(res.products);
          setShowSuggestions(true);
        } catch (error) {
          console.error(error);
        }
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    };

    const debounceTimer = setTimeout(fetchSuggestions, 250);
    return () => clearTimeout(debounceTimer);
  }, [query]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setShowSuggestions(false);
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      if (onNavigate) onNavigate();
    }
  };

  const handleSuggestionClick = (product) => {
    setQuery('');
    setShowSuggestions(false);
    navigate(`/product/${product._id}`);
    if (onNavigate) onNavigate();
  };

  return (
    <search ref={containerRef} className="relative w-full max-w-xl">
      <form onSubmit={handleSearch} className="relative">
        <label htmlFor={inputId} className="visually-hidden">
          Search products
        </label>
        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') setShowSuggestions(false);
          }}
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="search"
          placeholder="Search products, brands..."
          className="w-full pl-9 pr-4 py-2 rounded-full border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-black/20 focus:border-black font-body text-sm bg-white/95 text-neutral-900 placeholder:text-neutral-400"
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" size={16} aria-hidden="true" />
      </form>

      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-neutral-100 z-50 overflow-hidden">
          {suggestions.map((product) => {
            const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;
            const displayPrice = hasDiscount ? product.discountPrice : product.price;
            return (
              <button
                type="button"
                key={product._id}
                onClick={() => handleSuggestionClick(product)}
                className="w-full text-left px-4 py-3 hover:bg-neutral-50 cursor-pointer flex items-center gap-3 transition-colors border-b last:border-0 border-neutral-100"
              >
                <img
                  src={product.images?.[0]?.url || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=200'}
                  alt={product.name}
                  className="w-10 h-10 object-cover rounded-lg bg-neutral-100 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-heading font-medium text-sm text-neutral-900 truncate">{product.name}</p>
                  <p className="font-body text-xs text-neutral-600 font-semibold">${displayPrice.toFixed(2)}</p>
                </div>
              </button>
            );
          })}
          <button
            type="button"
            onClick={handleSearch}
            className="w-full px-4 py-3 text-center text-sm font-semibold text-black bg-neutral-50 hover:bg-neutral-100 transition-colors"
          >
            See all results for "{query}"
          </button>
        </div>
      )}
    </search>
  );
};
