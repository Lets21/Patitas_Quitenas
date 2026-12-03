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
          <label htmlFor={inputId} className="mb-1.5 block font-display text-[15px] font-medium text-gray-800">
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
            'w-full rounded-2xl border-2 bg-white px-4 py-2.5 text-gray-800 outline-none transition',
            'placeholder:text-gray-400 focus:ring-4',
            error
              ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
              : 'border-surface-300 hover:border-surface-400 focus:border-primary-400 focus:ring-primary-100',
            'disabled:cursor-not-allowed disabled:bg-surface-50 disabled:text-gray-500',
            className
          )}
        />
        {error ? (
          <p className="mt-1.5 text-sm font-semibold text-red-600">{error}</p>
        ) : hint ? (
          <p className="mt-1.5 text-sm text-gray-500">{hint}</p>
        ) : null}
      </div>
    );
  }
);
Input.displayName = 'Input';
