import React from 'react';
import PropTypes from 'prop-types';

export const Card = ({ children, className = '', hoverable = false, ...props }) => {
  return (
    <div
      className={`
        bg-white rounded-2xl border border-neutral-100 shadow-sm overflow-hidden
        ${hoverable ? 'transition-all hover:shadow-md hover:-translate-y-1' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = '' }) => (
  <div className={`px-6 py-5 border-b border-neutral-100 ${className}`}>
    {children}
  </div>
);

export const CardContent = ({ children, className = '' }) => (
  <div className={`p-6 ${className}`}>
    {children}
  </div>
);

export const CardFooter = ({ children, className = '' }) => (
  <div className={`px-6 py-4 bg-neutral-50 border-t border-neutral-100 ${className}`}>
    {children}
  </div>
);

Card.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  hoverable: PropTypes.bool,
};

CardHeader.propTypes = CardContent.propTypes = CardFooter.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};
