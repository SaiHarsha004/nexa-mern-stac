import React from 'react';
import PropTypes from 'prop-types';

export const Footer = ({ logo, links, social, copyText, className = '' }) => {
  return (
    <footer 
      className={`bg-neutral-50 py-12 border-t border-neutral-200 ${className}`}
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">Footer</h2>
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 sm:pt-24 lg:px-8 lg:pt-32">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8">
            {logo && <div className="h-7">{logo}</div>}
            {social && (
              <div className="flex space-x-6">
                {social}
              </div>
            )}
          </div>
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            {links && links}
          </div>
        </div>
        <div className="mt-16 border-t border-neutral-900/10 pt-8 sm:mt-20 lg:mt-24">
          <p className="text-xs leading-5 text-neutral-500">
            {copyText || `© ${new Date().getFullYear()} Our Company, Inc. All rights reserved.`}
          </p>
        </div>
      </div>
    </footer>
  );
};

Footer.propTypes = {
  logo: PropTypes.node,
  links: PropTypes.node,
  social: PropTypes.node,
  copyText: PropTypes.string,
  className: PropTypes.string,
};
