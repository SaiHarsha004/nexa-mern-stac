import React, { useState, useEffect, useRef, useId } from 'react';
import { Link } from 'react-router-dom';
import { X, Trash2, ShoppingBag, Tag } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { Button } from './Button';

export const CartDrawer = ({ isOpen, onClose }) => {
  const {
    cart,
    removeFromCart,
    updateQty,
    discountAmount,
    discountedTotal,
    coupon,
    applyCoupon,
    removeCoupon,
  } = useCart();
  const [couponInput, setCouponInput] = useState('');
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
    let pressedOutside = false;
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onPointerDown = (e) => { pressedOutside = isOutside(e); };
    const onPointerUp = (e) => { if (pressedOutside && isOutside(e)) onClose(); };
    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, [onClose]);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (applyCoupon(couponInput)) {
      setCouponInput('');
    }
  };

  if (!isOpen) return null;

  const FREE_SHIPPING_THRESHOLD = 100;
  const progress = Math.min((discountedTotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const remaining = Math.max(FREE_SHIPPING_THRESHOLD - discountedTotal, 0);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={onClose}
      {...{ closedby: 'any' }}
      className="fixed inset-y-0 right-0 m-0 ml-auto h-dvh max-h-dvh w-full max-w-[460px] bg-white p-0 shadow-2xl border-l border-neutral-100 open:flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-100 shrink-0">
        <h1 id={titleId} className="text-xl font-bold tracking-[-0.02em] flex items-center gap-2.5 text-black">
          <ShoppingBag size={22} strokeWidth={1.75} aria-hidden="true" />
          Your Cart
        </h1>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close cart"
          className="p-2 rounded-full hover:bg-neutral-100 text-neutral-500 hover:text-black transition-colors focus-visible:outline-2 focus-visible:outline-black"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-neutral-500 py-12">
            <ShoppingBag size={48} strokeWidth={1} className="mb-5 text-neutral-300" aria-hidden="true" />
            <p className="text-lg font-medium tracking-tight mb-6 text-neutral-700">Your cart is empty.</p>
            <Button type="button" onClick={onClose} variant="outline" className="w-full sm:w-auto">
              Continue Shopping
            </Button>
          </div>
        ) : (
          <div className="space-y-5">
            {cart.map((item) => (
              <div key={item.product} className="flex gap-4 group pb-5 border-b border-neutral-100 last:border-0">
                <div className="w-20 h-20 bg-neutral-50 flex-shrink-0 rounded-xl overflow-hidden border border-neutral-100">
                  <img
                    src={item.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=200'}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h2 className="font-semibold text-sm text-black leading-tight line-clamp-2">{item.name}</h2>
                      {item.variantSelected && (item.variantSelected.color || item.variantSelected.size) && (
                        <p className="text-xs text-neutral-500 mt-1">
                          {item.variantSelected.color && <span className="mr-2">Color: {item.variantSelected.color}</span>}
                          {item.variantSelected.size && <span>Size: {item.variantSelected.size}</span>}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.product)}
                      className="p-1.5 text-neutral-400 hover:text-red-600 rounded-full hover:bg-red-50 transition-colors shrink-0"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 size={16} aria-hidden="true" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <span className="font-semibold text-sm tracking-tight text-black">
                      ${(item.price * item.qty).toFixed(2)}
                    </span>
                    <div className="flex items-center gap-2 bg-neutral-100 rounded-full px-2.5 py-1">
                      <button
                        type="button"
                        onClick={() => updateQty(item.product, Math.max(1, item.qty - 1))}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-6 h-6 flex items-center justify-center hover:text-black text-neutral-600 transition-colors font-semibold"
                      >
                        -
                      </button>
                      <span className="w-5 text-center text-xs font-semibold text-black">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.product, item.qty + 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-6 h-6 flex items-center justify-center hover:text-black text-neutral-600 transition-colors font-semibold"
                      >
                        +
                      </button>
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
        <div className="p-6 border-t border-neutral-100 bg-white space-y-4 shrink-0">
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-neutral-600">
                {remaining > 0 ? `$${remaining.toFixed(2)} away from free shipping` : 'You qualify for free shipping!'}
              </span>
              <span className="font-semibold text-neutral-800">${FREE_SHIPPING_THRESHOLD}</span>
            </div>
            <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>
          </div>

          {coupon ? (
            <div className="flex items-center justify-between px-3.5 py-2 bg-emerald-50 border border-emerald-200 rounded-lg text-xs">
              <span className="flex items-center gap-1.5 font-semibold text-emerald-800">
                <Tag size={14} aria-hidden="true" />
                {coupon.code} ({coupon.label}) applied
              </span>
              <button type="button" onClick={removeCoupon} className="text-emerald-700 hover:underline font-medium">
                Remove
              </button>
            </div>
          ) : (
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <label htmlFor="cart-coupon-input" className="visually-hidden">Coupon code</label>
              <input
                id="cart-coupon-input"
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Coupon code (try NEXA10)"
                className="flex-1 px-3.5 py-2 text-sm border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/15 focus:border-black"
              />
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium bg-neutral-100 hover:bg-neutral-200 rounded-lg transition-colors text-neutral-800 shrink-0"
              >
                Apply
              </button>
            </form>
          )}

          <div className="space-y-1.5">
            {discountAmount > 0 && (
              <div className="flex items-center justify-between text-sm text-emerald-700">
                <span>Discount ({coupon.code})</span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex items-center justify-between">
              <span className="text-neutral-600 font-medium">Subtotal</span>
              <span className="font-bold text-2xl tracking-tight text-black">${discountedTotal.toFixed(2)}</span>
            </div>
          </div>
          <p className="text-xs text-neutral-500">Shipping &amp; taxes calculated at checkout.</p>
          <Link to="/checkout" onClick={onClose} className="block">
            <Button type="button" className="w-full">
              Proceed to Checkout
            </Button>
          </Link>
        </div>
      )}
    </dialog>
  );
};
