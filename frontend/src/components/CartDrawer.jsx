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
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-surface z-50 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <h2 className="text-xl font-heading font-bold flex items-center gap-2 text-text-main">
            <ShoppingBag size={24} className="text-primary" />
            Your Cart
          </h2>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-800 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-500">
              <ShoppingBag size={48} className="mb-4 text-slate-300" />
              <p className="font-medium font-body mb-2 text-text-main">Your cart is empty</p>
              <Button onClick={onClose} variant="outline" className="mt-4">Continue Shopping</Button>
            </div>
          ) : (
            <div className="space-y-6">
              {cart.map((item) => (
                <div key={item.product} className="flex gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="w-20 h-20 bg-white rounded-lg p-2 border border-slate-200 flex items-center justify-center">
                    <img src={item.image || 'https://via.placeholder.com/80'} alt={item.name} className="max-w-full max-h-full object-contain" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-heading font-semibold text-sm text-text-main line-clamp-1">{item.name}</h4>
                      {item.variantSelected && (
                        <p className="text-xs text-slate-500 mt-1">
                          {item.variantSelected.color && <span className="mr-2">Color: {item.variantSelected.color}</span>}
                          {item.variantSelected.size && <span>Size: {item.variantSelected.size}</span>}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-bold text-primary">${item.price.toFixed(2)}</span>
                      <div className="flex items-center gap-1 border border-slate-200 rounded-lg p-1 bg-white">
                        <button 
                          onClick={() => updateQty(item.product, Math.max(1, item.qty - 1))}
                          className="w-6 h-6 flex items-center justify-center hover:bg-slate-100 rounded text-slate-600"
                        >-</button>
                        <span className="w-6 text-center text-xs font-semibold">{item.qty}</span>
                        <button 
                          onClick={() => updateQty(item.product, item.qty + 1)}
                          className="w-6 h-6 flex items-center justify-center hover:bg-slate-100 rounded text-slate-600"
                        >+</button>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.product)}
                    className="self-start p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-slate-100 bg-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-500 font-body">Subtotal</span>
              <span className="font-heading font-bold text-lg text-text-main">${cartTotal.toFixed(2)}</span>
            </div>
            <p className="text-xs text-slate-400 mb-6 font-body">Shipping and taxes calculated at checkout.</p>
            <Link to="/checkout" onClick={onClose} className="block">
              <Button size="lg" className="w-full py-4 text-base font-semibold shadow-lg shadow-primary/20">
                Proceed to Checkout
              </Button>
            </Link>
          </div>
        )}
      </div>
    </>
  );
};
