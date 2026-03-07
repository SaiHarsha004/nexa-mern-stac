import React from 'react';
import PropTypes from 'prop-types';

export const SkeletonCard = ({ className = '' }) => {
  return (
    <div 
      className={`border border-neutral-100 rounded-2xl p-4 w-full mx-auto shadow-sm ${className}`}
      aria-hidden="true"
    >
      <div className="animate-pulse flex space-x-4">
        <div className="flex-1 space-y-4 py-1">
          {/* Main image placeholder */}
          <div className="h-48 bg-neutral-200 rounded-xl w-full"></div>
          
          <div className="space-y-3 pt-4">
            {/* Title placeholder */}
            <div className="h-4 bg-neutral-200 rounded w-3/4"></div>
            
            {/* Price/Rating placeholder */}
            <div className="flex justify-between items-center pt-2">
              <div className="h-4 bg-neutral-200 rounded w-1/4"></div>
              <div className="h-4 bg-neutral-200 rounded w-1/4"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

SkeletonCard.propTypes = {
  className: PropTypes.string,
};
