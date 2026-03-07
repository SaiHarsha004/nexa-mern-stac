import React from 'react';
import PropTypes from 'prop-types';

export const EmptyState = ({ title, description, icon, action, className = '' }) => {
  return (
    <div className={`text-center py-16 px-6 bg-neutral-50 rounded-2xl border border-neutral-100 ${className}`}>
      {icon && (
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-neutral-200 mb-6">
          {icon}
        </div>
      )}
      <h3 className="text-xl font-bold tracking-tight text-neutral-900 mb-2">{title}</h3>
      <p className="text-neutral-500 max-w-sm mx-auto mb-8 font-medium">{description}</p>
      {action && <div>{action}</div>}
    </div>
  );
};

EmptyState.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  icon: PropTypes.node,
  action: PropTypes.node,
  className: PropTypes.string,
};
