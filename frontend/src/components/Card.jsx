import React from 'react';

export const Card = ({ children, className = '', ...props }) => {
  return (
    <div className={`bg-surface rounded-xl border border-slate-200 shadow-sm overflow-hidden ${className}`} {...props}>
      {children}
    </div>
  );
};
