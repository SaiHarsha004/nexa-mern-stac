import React, { useState } from 'react';

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800';

export const ProductGallery = ({ images = [] }) => {
  const [activeImage, setActiveImage] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="w-full max-w-[520px] mx-auto aspect-square max-h-[460px] bg-slate-100 rounded-2xl flex items-center justify-center border border-slate-200">
        <span className="text-slate-400">No image available</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 max-w-[520px] mx-auto">
      <div className="w-full aspect-square max-h-[460px] bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 group relative">
        <img
          src={images[activeImage]?.url || FALLBACK_IMG}
          alt={images[activeImage]?.altText || 'Product image'}
          onError={(e) => {
            if (e.currentTarget.src !== FALLBACK_IMG) e.currentTarget.src = FALLBACK_IMG;
          }}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar">
          {images.map((img, idx) => (
            <button
              type="button"
              key={idx}
              onClick={() => setActiveImage(idx)}
              aria-label={`View image ${idx + 1}`}
              className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                idx === activeImage ? 'border-black ring-2 ring-black/15' : 'border-transparent hover:border-slate-300'
              } bg-slate-50`}
            >
              <img
                src={img.url || FALLBACK_IMG}
                alt={img.altText || `Thumbnail ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
