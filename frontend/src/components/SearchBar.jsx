import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { productService } from '../services/productService';

export const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const navigate = useNavigate();

  // Debounce search suggestions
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

    const debounceTimer = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(debounceTimer);
  }, [query]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setShowSuggestions(false);
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  const handleSuggestionClick = (product) => {
    setQuery('');
    setShowSuggestions(false);
    navigate(`/product/${product._id}`);
  };

  return (
    <div className="relative w-full max-w-xl">
      <form onSubmit={handleSearch} className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products, brands and categories..."
          className="w-full pl-10 pr-4 py-2 rounded-full border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary font-body text-sm bg-slate-50"
        />
        <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
      </form>

      {/* Auto-suggest Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-slate-100 z-50 overflow-hidden">
          {suggestions.map((product) => (
            <div
              key={product._id}
              onClick={() => handleSuggestionClick(product)}
              className="px-4 py-3 hover:bg-slate-50 cursor-pointer flex items-center gap-3 transition-colors border-b last:border-0 border-slate-100"
            >
              <img src={product.images[0]?.url || 'https://via.placeholder.com/40'} alt={product.name} className="w-10 h-10 object-cover rounded-md" />
              <div>
                <p className="font-heading font-medium text-sm text-text-main line-clamp-1">{product.name}</p>
                <p className="font-body text-xs text-primary font-semibold">${product.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
          <div 
            onClick={handleSearch}
            className="px-4 py-3 text-center text-sm font-medium text-primary hover:bg-slate-50 cursor-pointer"
          >
            See all results for "{query}"
          </div>
        </div>
      )}
    </div>
  );
};
