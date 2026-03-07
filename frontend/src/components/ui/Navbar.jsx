import React from 'react';
import PropTypes from 'prop-types';

export const Navbar = ({ brand, navigation, actions, className = '' }) => {
  return (
    <header 
      className={`sticky top-0 z-40 w-full backdrop-blur flex-none transition-colors duration-500 lg:z-50 bg-white/80 supports-backdrop-blur:bg-white/60 border-b border-neutral-200/50 ${className}`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="py-4 border-b border-neutral-900/10 lg:px-8 lg:border-0 dark:border-neutral-300/10 px-4 md:px-6">
          <div className="relative flex items-center">
            {brand && (
              <div className="mr-4 flex md:w-auto" role="banner">
                {brand}
              </div>
            )}
            
            {navigation && (
              <div className="relative hidden lg:flex items-center ml-auto">
                <nav className="text-sm leading-6 font-semibold text-neutral-700 dark:text-neutral-200" role="navigation">
                  <ul className="flex space-x-8">
                    {navigation}
                  </ul>
                </nav>
              </div>
            )}
            
            {actions && (
              <div className="flex items-center ml-auto lg:ml-8 border-l border-neutral-200 pl-6 dark:border-neutral-800">
                {actions}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

Navbar.propTypes = {
  brand: PropTypes.node,
  navigation: PropTypes.node,
  actions: PropTypes.node,
  className: PropTypes.string,
};
