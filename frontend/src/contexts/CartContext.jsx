import React, { createContext, useReducer, useEffect } from 'react';
import { toast } from 'react-toastify';

const CartContext = createContext();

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
    const localData = localStorage.getItem('cart');
    return localData ? JSON.parse(localData) : initial;
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state));
  }, [state]);

  const addToCart = (product, qty, variantSelected) => {
    dispatch({
      type: 'ADD_ITEM',
      payload: { 
        product: product._id, 
        name: product.name, 
        image: product.images[0]?.url, 
        price: product.price, 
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
  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
    toast.info('Cart cleared');
  };

  const cartTotal = state.items.reduce((total, item) => total + item.price * item.qty, 0);
  const cartCount = state.items.reduce((count, item) => count + item.qty, 0);

  return (
    <CartContext.Provider value={{ cart: state.items, addToCart, removeFromCart, updateQty, clearCart, cartTotal, cartCount }}>
      {children}
    </CartContext.Provider>
  );
};

export { CartContext, CartProvider };
