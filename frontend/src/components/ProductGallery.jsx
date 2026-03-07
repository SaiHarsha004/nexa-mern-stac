import React, { useState } from 'react';

export const ProductGallery = ({ images = [] }) => {
  const [activeImage, setActiveImage] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="w-full aspect-square bg-slate-100 rounded-2xl flex items-center justify-center border border-slate-200">
        <span className="text-slate-400">No image available</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="w-full aspect-square bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 group cursor-zoom-in relative">
        <img 
          src={images[activeImage]?.url} 
          alt={images[activeImage]?.altText || 'Product Image'} 
          className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-125"
        />
      </div>

      {images.length > 1 && (
        <div className="flex gap-4 overflow-x-auto pb-2 hide-scrollbar">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveImage(idx)}
              className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                idx === activeImage ? 'border-primary ring-2 ring-primary/20' : 'border-transparent hover:border-slate-300'
              } bg-slate-50`}
            >
              <img src={img.url} alt={img.altText} className="w-full h-full object-cover mix-blend-multiply" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
