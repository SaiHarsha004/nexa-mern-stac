import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';

export const NotFound = () => {
  return (
    <div className="min-h-[65vh] flex flex-col items-center justify-center text-center px-6 py-20">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400 mb-3">404</p>
      <h1 className="text-4xl font-bold text-neutral-900 mb-3">Page not found</h1>
      <p className="text-neutral-500 max-w-md mb-8">
        The page you are looking for doesn’t exist or may have been moved.
      </p>
      <Link to="/">
        <Button type="button">Return Home</Button>
      </Link>
    </div>
  );
};
