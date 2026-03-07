import React from 'react';

export const VariantSelector = ({ variants = [], selectedVariant, onSelect }) => {
  if (!variants || variants.length === 0) return null;

  // Extract unique colors and sizes
  const colors = [...new Set(variants.map(v => v.color).filter(Boolean))];
  const sizes = [...new Set(variants.map(v => v.size).filter(Boolean))];

  return (
    <div className="space-y-6 py-4 border-y border-slate-100 my-6">
      {colors.length > 0 && (
        <div>
          <h4 className="text-sm font-heading font-medium text-slate-900 mb-3">Color</h4>
          <div className="flex flex-wrap gap-2">
            {colors.map(color => (
              <button
                key={color}
                onClick={() => onSelect({ ...selectedVariant, color })}
                className={`w-10 h-10 rounded-full border-2 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary ${
                  selectedVariant?.color === color ? 'border-primary ring-2 ring-primary/30' : 'border-slate-200 hover:border-slate-300'
                }`}
                style={{ backgroundColor: color.toLowerCase() }}
                title={color}
              />
            ))}
          </div>
        </div>
      )}

      {sizes.length > 0 && (
        <div>
          <div className="flex justify-between items-center mb-3">
            <h4 className="text-sm font-heading font-medium text-slate-900">Size</h4>
            <button className="text-xs text-primary hover:underline">Size Guide</button>
          </div>
          <div className="flex flex-wrap gap-2">
            {sizes.map(size => {
              // Optionally check if specific size is in stock for selected color
              const isAvailable = variants.some(v => v.size === size && (!selectedVariant?.color || v.color === selectedVariant.color) && v.stock > 0);
              
              return (
                <button
                  key={size}
                  onClick={() => isAvailable && onSelect({ ...selectedVariant, size })}
                  disabled={!isAvailable}
                  className={`px-4 py-2 border rounded-md text-sm font-medium transition-colors ${
                    !isAvailable 
                      ? 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed opacity-60' 
                      : selectedVariant?.size === size
                        ? 'bg-slate-900 border-slate-900 text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
