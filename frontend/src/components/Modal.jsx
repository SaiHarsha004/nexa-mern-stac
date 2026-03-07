import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export const Modal = ({ isOpen, onClose, title, children }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal panel */}
      <div className="relative bg-surface rounded-xl shadow-xl w-full max-w-md p-6 transform transition-all flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-heading font-semibold text-text-main">{title}</h3>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors bg-transparent border-0 outline-none p-1 rounded-md hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>
        <div className="text-sm text-text-main/80 font-body">
          {children}
        </div>
      </div>
    </div>
  );
};
