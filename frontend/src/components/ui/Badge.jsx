import React from 'react';
import PropTypes from 'prop-types';

export const Badge = ({ children, variant = 'neutral', className = '', ...props }) => {
  const variants = {
    primary: 'bg-primary text-white',
    neutral: 'bg-neutral-100 text-neutral-800',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-amber-100 text-amber-800',
    destructive: 'bg-red-100 text-red-800',
  };

  return (
    <span 
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};

Badge.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'neutral', 'success', 'warning', 'destructive']),
  className: PropTypes.string,
};
