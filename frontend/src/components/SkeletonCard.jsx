import React from 'react';
import { Card } from './Card';

export const SkeletonCard = () => {
  return (
    <Card className="animate-pulse">
      <div className="h-48 bg-slate-200"></div>
      <div className="p-4 space-y-3">
        <div className="h-4 bg-slate-200 rounded w-3/4"></div>
        <div className="h-4 bg-slate-200 rounded w-1/2"></div>
        <div className="pt-4 flex justify-between items-center">
          <div className="h-6 bg-slate-200 rounded w-1/4"></div>
          <div className="h-8 bg-slate-200 rounded w-1/3"></div>
        </div>
      </div>
    </Card>
  );
};
