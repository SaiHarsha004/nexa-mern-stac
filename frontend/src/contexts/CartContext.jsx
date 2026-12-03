import React, { createContext, useReducer, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const CartContext = createContext();

const VALID_COUPONS = {
  NEXA10: { code: 'NEXA10', discountRate: 0.1, label: '10% off' },
  WELCOME15: { code: 'WELCOME15', discountRate: 0.15, label: '15% off' },
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = state.items.find(item => item.product === action.payload.product);
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item.product === existingItem.product ? { ...item, qty: item.qty + action.payload.qty } : item
          )
        };
      }
      return { ...state, items: [...state.items, action.payload] };
    }

    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.product !== action.payload)
      };

    case 'UPDATE_QTY':
      return {
        ...state,
        items: state.items.map(item =>
          item.product === action.payload.id ? { ...item, qty: action.payload.qty } : item
        )
      };

    case 'CLEAR_CART':
      return { ...state, items: [] };

    default:
      return state;
  }
};

const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [] }, (initial) => {
    try {
      const localData = localStorage.getItem('cart');
      return localData ? JSON.parse(localData) : initial;
    } catch {
      return initial;
    }
  });
  const [coupon, setCoupon] = useState(null);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state));
  }, [state]);

  const addToCart = (product, qty = 1, variantSelected) => {
    const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;
    const effectivePrice = hasDiscount ? product.discountPrice : product.price;
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        product: product._id,
        name: product.name,
        image: product.images?.[0]?.url || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
        price: effectivePrice,
        qty,
        variantSelected
      }
    });
    toast.success(`${product.name} added to cart`);
  };

  const removeFromCart = (id) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
    toast.info('Item removed from cart');
  };

  const updateQty = (id, qty) => dispatch({ type: 'UPDATE_QTY', payload: { id, qty } });

  const clearCart = (silent = false) => {
    dispatch({ type: 'CLEAR_CART' });
    setCoupon(null);
    if (!silent) toast.info('Cart cleared');
  };

  const applyCoupon = (rawCode) => {
    const code = (rawCode || '').trim().toUpperCase();
    if (!code) {
      toast.error('Please enter a coupon code');
      return false;
    }
    const found = VALID_COUPONS[code];
    if (!found) {
      toast.error('Invalid coupon code. Try NEXA10 or WELCOME15.');
      return false;
    }
    setCoupon(found);
    toast.success(`Coupon ${found.code} applied (${found.label})`);
    return true;
  };

  const removeCoupon = () => {
    setCoupon(null);
    toast.info('Coupon removed');
  };

  const cartTotal = state.items.reduce((total, item) => total + item.price * item.qty, 0);
  const discountAmount = coupon ? Number((cartTotal * coupon.discountRate).toFixed(2)) : 0;
  const discountedTotal = Math.max(0, Number((cartTotal - discountAmount).toFixed(2)));
  const cartCount = state.items.reduce((count, item) => count + item.qty, 0);

  return (
    <CartContext.Provider
      value={{
        cart: state.items,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        cartTotal,
        discountAmount,
        discountedTotal,
        coupon,
        applyCoupon,
        removeCoupon,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export { CartContext, CartProvider };
