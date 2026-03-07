import React from 'react';
import { PackageOpen } from 'lucide-react';

export const EmptyState = ({ 
  icon = PackageOpen, 
  title = "No data found", 
  description = "We couldn't find what you're looking for.",
  action
}) => {
  const IconComponent = icon;

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="bg-slate-100 p-4 rounded-full mb-4">
        <IconComponent size={48} className="text-slate-400" />
      </div>
      <h3 className="text-lg font-heading font-semibold text-text-main mb-2">{title}</h3>
      <p className="text-slate-500 font-body mb-6 max-w-sm">{description}</p>
      {action && action}
    </div>
  );
};
