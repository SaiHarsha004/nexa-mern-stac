import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Outlet } from 'react-router-dom';
import { CartDrawer } from '../components/CartDrawer';

export const CustomerLayout = ({ cartOpenState }) => {
  const [isCartOpen, setIsCartOpen] = cartOpenState || [false, () => {}];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onCartClick={() => setIsCartOpen(true)} />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      {/* No max-width constraint on main — sections handle their own widths */}
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
