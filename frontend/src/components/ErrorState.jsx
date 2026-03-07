import React from 'react';
import { AlertCircle } from 'lucide-react';
import { Button } from './Button';

export const ErrorState = ({ 
  title = "Something went wrong", 
  message = "An error occurred while communicating with the server.",
  onRetry 
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 border border-red-200 bg-red-50 rounded-xl text-center">
      <AlertCircle className="text-red-500 mb-4" size={40} />
      <h3 className="text-lg font-heading font-semibold text-red-900 mb-2">{title}</h3>
      <p className="text-red-700 font-body text-sm mb-6">{message}</p>
      {onRetry && (
        <Button variant="danger" onClick={onRetry}>
          Try Again
        </Button>
      )}
    </div>
  );
};
