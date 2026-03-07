import React from 'react';
import { Link } from 'react-router-dom';
import { Monitor, Smartphone, Headphones, Watch, Camera, Gamepad2 } from 'lucide-react';

const categories = [
  { name: 'Laptops', icon: Monitor, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=600', color: 'text-blue-500', bg: 'bg-blue-50' },
  { name: 'Phones', icon: Smartphone, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600', color: 'text-emerald-500', bg: 'bg-emerald-50' },
  { name: 'Audio', icon: Headphones, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600', color: 'text-amber-500', bg: 'bg-amber-50' },
  { name: 'Wearables', icon: Watch, image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=600', color: 'text-rose-500', bg: 'bg-rose-50' },
  { name: 'Cameras', icon: Camera, image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=600', color: 'text-purple-500', bg: 'bg-purple-50' },
  { name: 'Gaming', icon: Gamepad2, image: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&q=80&w=600', color: 'text-indigo-500', bg: 'bg-indigo-50' },
];

export const CategoryGrid = () => {
  return (
    <section className="mb-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-heading font-bold text-text-main">Shop by Category</h2>
        <Link to="/categories" className="text-primary font-medium hover:underline text-sm font-body">
          View all categories &rarr;
        </Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((category) => (
          <Link 
            key={category.name} 
            to={`/products?category=${category.name}`}
            className="group relative flex flex-col items-center justify-end p-6 h-48 bg-surface rounded-2xl border border-slate-200 overflow-hidden hover:border-primary/50 hover:shadow-lg transition-all duration-300"
          >
            <div className="absolute inset-0 z-0">
               <img src={category.image} alt={category.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
            </div>
            <div className={`relative z-10 p-3 rounded-full bg-white/10 backdrop-blur-md text-white mb-2 group-hover:-translate-y-2 transition-transform duration-300`}>
              <category.icon size={24} />
            </div>
            <h3 className="relative z-10 font-heading font-semibold text-white group-hover:-translate-y-2 transition-transform duration-300 shadow-sm">{category.name}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
};
