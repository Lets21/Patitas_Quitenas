import React from 'react';
import { clsx } from 'clsx';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'soft' | 'dark' | 'sun';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  children: React.ReactNode;
}

/**
 * Botón "de juguete": borde marcado y sombra sólida que se hunde al presionar,
 * como un juguete de goma. Las variantes ghost/soft son planas.
 */
export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  children,
  className,
  disabled,
  ...props
}) => {
  const toy =
    'border-2 border-gray-900 shadow-toy hover:-translate-y-0.5 hover:shadow-[0_6px_0_0_rgba(29,26,23,.9)] active:translate-y-[3px] active:shadow-toy-sm';

  const base =
    'group/btn relative inline-flex select-none items-center justify-center gap-2 rounded-full font-display font-semibold tracking-[0.01em] ' +
    'transition-all duration-150 ease-out focus:outline-none focus-visible:ring-4 focus-visible:ring-offset-0 ' +
    'disabled:pointer-events-none disabled:opacity-50';

  const variants = {
    primary: `${toy} bg-primary-500 text-white hover:bg-primary-600 focus-visible:ring-primary-200`,
    secondary: `${toy} bg-accent-500 text-white hover:bg-accent-600 focus-visible:ring-accent-200`,
    sun: `${toy} bg-sun-400 text-gray-900 hover:bg-sun-300 focus-visible:ring-sun-200`,
    dark: `${toy} bg-gray-900 text-white hover:bg-gray-800 focus-visible:ring-gray-300`,
    outline: `${toy} bg-white text-gray-900 hover:bg-surface-50 focus-visible:ring-primary-200`,
    danger: `${toy} bg-red-500 text-white hover:bg-red-600 focus-visible:ring-red-200`,
    ghost: 'text-gray-700 hover:bg-gray-900/[.06] hover:text-gray-900 focus-visible:ring-gray-200',
    soft: 'bg-primary-50 text-primary-700 hover:bg-primary-100 focus-visible:ring-primary-200',
  };

  const sizes = {
    sm: 'h-9 px-4 text-sm',
    md: 'h-11 px-5 text-[15px]',
    lg: 'h-14 px-7 text-lg',
  };

  return (
    <button
      className={clsx(base, variants[variant], sizes[size], className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && (
        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </button>
  );
};
