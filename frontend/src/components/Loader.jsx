import React from 'react';
import { Loader2 } from 'lucide-react';

export const Loader = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 16,
    md: 24,
    lg: 32,
    xl: 48
  };

  return (
    <div className={`flex justify-center items-center ${className}`}>
      <Loader2 
        className="animate-spin text-primary" 
        size={sizes[size] || sizes.md} 
      />
    </div>
  );
};

export const FullPageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background/50 backdrop-blur-sm">
    <Loader size="xl" />
  </div>
);
