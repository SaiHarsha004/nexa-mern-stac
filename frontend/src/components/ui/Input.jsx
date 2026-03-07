import React, { forwardRef } from 'react';
import PropTypes from 'prop-types';

export const Input = forwardRef(({
  label,
  id,
  error,
  helperText,
  className = '',
  required = false,
  ...props
}, ref) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label 
          htmlFor={inputId} 
          className="block text-sm font-medium text-neutral-700 mb-1"
        >
          {label} {required && <span className="text-destructive">*</span>}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        required={required}
        aria-invalid={!!error}
        aria-describedby={`${error ? errorId : ''} ${helperText ? helperId : ''}`}
        className={`
          block w-full rounded-xl border-0 py-3 px-4 text-neutral-900 shadow-sm ring-1 ring-inset 
          ${error ? 'ring-destructive focus:ring-destructive' : 'ring-neutral-300 focus:ring-primary'} 
          placeholder:text-neutral-400 focus:ring-2 focus:ring-inset sm:text-sm sm:leading-6 transition-shadow
        `}
        {...props}
      />
      {error && (
        <p className="mt-2 text-sm text-destructive" id={errorId} role="alert">
          {error}
        </p>
      )}
      {helperText && !error && (
        <p className="mt-2 text-sm text-neutral-500" id={helperId}>
          {helperText}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

Input.propTypes = {
  label: PropTypes.string,
  id: PropTypes.string,
  error: PropTypes.string,
  helperText: PropTypes.string,
  className: PropTypes.string,
  required: PropTypes.bool,
};
