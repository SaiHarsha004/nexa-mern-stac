import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Menu, X } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { motion, AnimatePresence } from 'framer-motion';
import { SearchBar } from './SearchBar';

export const Navbar = ({ onCartClick }) => {
  const { cartCount } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { to: '/products', label: 'Shop All' },
    { to: '/search?category=Laptops', label: 'Laptops' },
    { to: '/search?category=Phones', label: 'Phones' },
    { to: '/search?category=Fashion', label: 'Fashion' },
    { to: '/search?category=Shoes', label: 'Shoes' },
    { to: '/search?category=Gaming', label: 'Gaming' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/70 backdrop-blur-2xl backdrop-saturate-150 shadow-sm border-b border-white/20'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="h-16 flex items-center justify-between">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 z-10 shrink-0"
            >
              <img src="/logo.svg" alt="Nexa" className="w-8 h-8" />
              <span className="text-xl font-bold tracking-[-0.02em] text-black">Nexa</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-[13px] font-medium text-neutral-500 hover:text-black transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-5 z-10 shrink-0">
              <div className="hidden md:block w-48 lg:w-64">
                <SearchBar />
              </div>
              <Link
                to="/profile"
                className="text-neutral-600 hover:text-black transition-colors hidden sm:block"
              >
                <User size={18} strokeWidth={1.5} />
              </Link>
              <button
                onClick={onCartClick}
                className="relative text-neutral-600 hover:text-black transition-colors"
              >
                <ShoppingCart size={18} strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 bg-black text-white text-[10px] font-semibold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden text-black"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white pt-20 px-8"
          >
            <nav className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="text-2xl font-medium text-black hover:text-neutral-500 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/profile"
                onClick={() => setMobileOpen(false)}
                className="text-2xl font-medium text-black hover:text-neutral-500 transition-colors"
              >
                Account
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
