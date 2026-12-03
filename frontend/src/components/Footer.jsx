import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Github } from 'lucide-react';

const footerNav = {
  Shop: [
    { label: 'All Products', to: '/products' },
    { label: 'Laptops', to: '/products?category=Laptops' },
    { label: 'Phones', to: '/products?category=Phones' },
    { label: 'Audio', to: '/products?category=Audio' },
  ],
  Company: [
    { label: 'Our Story', to: '/about' },
    { label: 'Sustainability', to: '/sustainability' },
    { label: 'Careers', to: '/careers' },
    { label: 'Press', to: '/press' },
  ],
  Support: [
    { label: 'Help Center', to: '/help' },
    { label: 'Shipping', to: '/shipping' },
    { label: 'Returns', to: '/returns' },
    { label: 'Contact', to: '/contact' },
  ],
};

export const Footer = () => {
  return (
    <footer className="bg-neutral-950 text-white pt-20 pb-12 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4">
            <div className="flex items-center gap-2 mb-6">
              <img src="/logo.svg" alt="Nexa" className="w-9 h-9 brightness-0 invert" />
              <span className="text-2xl font-bold tracking-[-0.02em] text-white">Nexa</span>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-xs mb-8">
              Redefining the standard for modern commerce. Products crafted for
              performance, elegance, and the way you live.
            </p>
            <div className="flex items-center gap-5">
              <Link
                to="/about"
                aria-label="Follow Nexa updates"
                className="text-neutral-400 hover:text-white transition-colors"
              >
                <Instagram size={18} strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <Link
                to="/press"
                aria-label="Nexa press & social announcements"
                className="text-neutral-400 hover:text-white transition-colors"
              >
                <Twitter size={18} strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <Link
                to="/sustainability"
                aria-label="Nexa engineering and open impact report"
                className="text-neutral-400 hover:text-white transition-colors"
              >
                <Github size={18} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(footerNav).map(([title, links]) => (
            <div key={title} className="col-span-1 md:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400 mb-5">
                {title}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-neutral-400 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-neutral-400">
            &copy; {new Date().getFullYear()} Nexa. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-neutral-400">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
            <Link to="/cookies" className="hover:text-white transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
