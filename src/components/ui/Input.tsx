import * as React from 'react';
import { clsx } from 'clsx';

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  hint?: string;
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, className = '', id, name, ...props }, ref) => {
    const inputId = id || name;
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="mb-1.5 block text-sm font-semibold text-gray-700">
            {label}
          </label>
        )}

        <input
          id={inputId}
          name={name}
          ref={ref}
          aria-invalid={!!error || undefined}
          {...props}
          className={clsx(
            'w-full rounded-xl border bg-white px-3.5 py-2.5 text-gray-800 shadow-sm outline-none transition',
            'placeholder:text-gray-400 focus:ring-4',
            error
              ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
              : 'border-gray-200 hover:border-gray-300 focus:border-primary-400 focus:ring-primary-100',
            'disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500',
            className
          )}
        />

        {error ? (
          <p className="mt-1.5 text-sm font-medium text-red-600">{error}</p>
        ) : hint ? (
          <p className="mt-1.5 text-sm text-gray-500">{hint}</p>
        ) : null}
      </div>
    );
  }
);
Input.displayName = 'Input';
