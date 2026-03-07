import React from 'react';
import { Button } from './Button';
import { Link } from 'react-router-dom';

export const HeroBanner = () => {
  return (
    <div className="relative bg-slate-900 rounded-3xl overflow-hidden mb-12 h-[500px] flex items-center">
      {/* Background Image & Gradient overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
          alt="Shopping Banner" 
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
      </div>

      <div className="relative z-10 p-8 sm:p-12 lg:p-16 max-w-2xl">
        <span className="inline-block py-1 px-3 rounded-full bg-primary/20 text-primary font-body text-sm font-semibold mb-4 tracking-wider">
          NEW ARRIVALS 2026
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6">
          Upgrade your tech, elevate your life.
        </h1>
        <p className="text-slate-300 font-body text-lg mb-8 max-w-lg">
          Discover the latest premium electronics, from high-performance laptops to immersive audio gear. Exclusive deals available today.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link to="/products">
            <Button size="lg" className="px-8 py-3 text-lg h-auto">Shop Now</Button>
          </Link>
          <Link to="/categories/trending">
            <Button variant="outline" className="px-8 py-3 text-lg h-auto bg-white/10 text-white border-white/20 hover:bg-white/20">
              Trending
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
