import React from 'react';
import { Link } from 'react-router-dom';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { Button } from './Button';

export const CartDrawer = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, updateQty, cartTotal } = useCart();

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full sm:w-[480px] bg-white z-50 shadow-2xl flex flex-col animate-in slide-in-from-right duration-500">
        
        {/* Header */}
        <div className="flex items-center justify-between p-8 border-b border-neutral-100">
          <h2 className="text-2xl font-bold tracking-[-0.02em] flex items-center gap-3 text-black">
            <ShoppingBag size={24} strokeWidth={1.5} />
            Your Cart
          </h2>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-neutral-100 text-neutral-400 hover:text-black transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-neutral-500">
              <ShoppingBag size={48} strokeWidth={1} className="mb-6 text-neutral-300" />
              <p className="text-lg font-medium tracking-tight mb-8">Your cart is empty.</p>
              <Button onClick={onClose} variant="outline" size="lg" className="w-full sm:w-auto">
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {cart.map((item) => (
                <div key={item.product} className="flex gap-6 group">
                  <div className="w-24 h-24 bg-neutral-50 flex-shrink-0 rounded-2xl overflow-hidden pt-2 pl-2 border border-neutral-100 mix-blend-multiply">
                    <img src={item.image || 'https://via.placeholder.com/80'} alt={item.name} className="w-full h-full object-cover rounded-tl-xl" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="font-semibold text-sm text-black leading-tight line-clamp-2">{item.name}</h4>
                        {item.variantSelected && (
                          <p className="text-xs text-neutral-500 mt-1">
                            {item.variantSelected.color && <span className="mr-2">Color: {item.variantSelected.color}</span>}
                            {item.variantSelected.size && <span>Size: {item.variantSelected.size}</span>}
                          </p>
                        )}
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.product)}
                        className="p-1.5 text-neutral-300 hover:text-black rounded-full transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <span className="font-semibold text-sm tracking-tight text-black">${item.price.toFixed(2)}</span>
                      <div className="flex items-center gap-3 bg-neutral-50 rounded-full px-3 py-1">
                        <button 
                          onClick={() => updateQty(item.product, Math.max(1, item.qty - 1))}
                          className="w-5 h-5 flex items-center justify-center hover:text-black text-neutral-400 transition-colors"
                        >-</button>
                        <span className="w-4 text-center text-xs font-semibold text-black">{item.qty}</span>
                        <button 
                          onClick={() => updateQty(item.product, item.qty + 1)}
                          className="w-5 h-5 flex items-center justify-center hover:text-black text-neutral-400 transition-colors"
                        >+</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-8 border-t border-neutral-100 bg-white space-y-5">
            {/* Free Shipping Progress */}
            {(() => {
              const FREE_SHIPPING_THRESHOLD = 100;
              const progress = Math.min((cartTotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
              const remaining = Math.max(FREE_SHIPPING_THRESHOLD - cartTotal, 0);
              return (
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-neutral-500">
                      {remaining > 0 ? `$${remaining.toFixed(2)} away from free shipping` : '🎉 You qualify for free shipping!'}
                    </span>
                    <span className="font-semibold text-neutral-700">${FREE_SHIPPING_THRESHOLD}</span>
                  </div>
                  <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
                  </div>
                </div>
              );
            })()}

            {/* Coupon Code */}
            <div className="flex gap-2">
              <input type="text" placeholder="Coupon code" className="flex-1 px-4 py-2.5 text-sm border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
              <button className="px-5 py-2.5 text-sm font-medium bg-neutral-100 hover:bg-neutral-200 rounded-lg transition-colors text-neutral-700">Apply</button>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-neutral-500 font-medium">Subtotal</span>
              <span className="font-bold text-2xl tracking-tighter text-black">${cartTotal.toFixed(2)}</span>
            </div>
            <p className="text-sm text-neutral-400">Shipping & taxes calculated at checkout.</p>
            <Link to="/checkout" onClick={onClose} className="block">
              <Button size="lg" className="w-full group">
                Proceed to Checkout
              </Button>
            </Link>
          </div>
        )}
      </div>
    </>
  );
};
