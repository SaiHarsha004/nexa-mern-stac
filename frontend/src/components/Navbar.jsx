import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, ShieldCheck } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { motion, AnimatePresence } from 'framer-motion';
import { SearchBar } from './SearchBar';

export const Navbar = ({ onCartClick }) => {
  const { cartCount } = useCart();
  const { user } = useAuth();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = location.pathname === '/';
  const isOverDarkHero = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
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

  const isAdmin = user && (user.role === 'admin' || user.role === 'manager');

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isOverDarkHero
            ? 'bg-gradient-to-b from-black/60 via-black/30 to-transparent text-white'
            : 'bg-white/90 backdrop-blur-2xl backdrop-saturate-150 shadow-sm border-b border-neutral-200/70 text-neutral-900'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="h-16 flex items-center justify-between gap-4">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 shrink-0"
            >
              <img
                src="/logo.svg"
                alt="Nexa"
                className={`w-8 h-8 transition-all ${isOverDarkHero ? 'brightness-0 invert' : ''}`}
              />
              <span className={`text-xl font-bold tracking-[-0.02em] ${isOverDarkHero ? 'text-white' : 'text-black'}`}>
                Nexa
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav aria-label="Primary" className="hidden lg:flex items-center gap-6 xl:gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`text-[13px] font-medium whitespace-nowrap transition-colors duration-200 ${
                    isOverDarkHero
                      ? 'text-white/85 hover:text-white'
                      : 'text-neutral-600 hover:text-black'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-3 sm:gap-4 shrink-0">
              <div className="hidden md:block w-48 lg:w-56 xl:w-64">
                <SearchBar />
              </div>
              {isAdmin && (
                <Link
                  to="/admin"
                  className={`hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full transition-colors ${
                    isOverDarkHero
                      ? 'bg-white/15 text-white hover:bg-white/25'
                      : 'bg-neutral-100 text-neutral-900 hover:bg-neutral-200'
                  }`}
                >
                  <ShieldCheck size={14} aria-hidden="true" />
                  Admin
                </Link>
              )}
              <Link
                to="/profile"
                aria-label={user ? `Account (${user.name})` : 'Sign in or account'}
                className={`hidden sm:inline-flex items-center gap-1.5 p-2 rounded-full transition-colors ${
                  isOverDarkHero
                    ? 'text-white/90 hover:text-white hover:bg-white/10'
                    : 'text-neutral-700 hover:text-black hover:bg-neutral-100'
                }`}
              >
                <User size={18} strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={onCartClick}
                aria-label={`Open shopping cart (${cartCount} items)`}
                className={`relative p-2 rounded-full transition-colors ${
                  isOverDarkHero
                    ? 'text-white/90 hover:text-white hover:bg-white/10'
                    : 'text-neutral-700 hover:text-black hover:bg-neutral-100'
                }`}
              >
                <ShoppingCart size={18} strokeWidth={1.75} aria-hidden="true" />
                {cartCount > 0 && (
                  <span className={`absolute -top-0.5 -right-0.5 text-[10px] font-bold min-w-4 h-4 px-1 rounded-full flex items-center justify-center ${
                    isOverDarkHero ? 'bg-white text-black' : 'bg-black text-white'
                  }`}>
                    {cartCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                className={`lg:hidden p-2 rounded-full transition-colors ${
                  isOverDarkHero
                    ? 'text-white hover:bg-white/10'
                    : 'text-black hover:bg-neutral-100'
                }`}
              >
                {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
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
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-white pt-20 px-6 pb-8 overflow-y-auto lg:hidden"
          >
            <div className="mb-6 md:hidden">
              <SearchBar onNavigate={() => setMobileOpen(false)} />
            </div>
            <nav aria-label="Mobile" className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="text-2xl font-semibold text-black hover:text-neutral-500 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <hr className="border-neutral-100 my-1" />
              <Link
                to="/profile"
                onClick={() => setMobileOpen(false)}
                className="text-xl font-medium text-neutral-800 hover:text-black transition-colors"
              >
                {user ? `Account (${user.name})` : 'Sign In / Account'}
              </Link>
              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="text-xl font-medium text-neutral-800 hover:text-black transition-colors"
                >
                  Admin Panel
                </Link>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
