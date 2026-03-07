import React from 'react';

export const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyle = "px-6 py-3 font-body font-semibold rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-95";
  
  const variants = {
    primary: "bg-black text-white hover:bg-slate-800 focus:ring-black",
    secondary: "bg-slate-100 text-black hover:bg-slate-200 focus:ring-slate-200",
    outline: "border-2 border-black text-black hover:bg-black hover:text-white focus:ring-black",
    danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-600",
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};
