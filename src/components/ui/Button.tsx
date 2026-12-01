import React from 'react';
import { clsx } from 'clsx';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'soft' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  children: React.ReactNode;
}

/**
 * Botón del sistema de diseño.
 * - primary: verde bosque (acciones principales de gestión)
 * - secondary: terracota (acciones del adoptante: adoptar, aplicar)
 * - soft: tonal, para acciones secundarias dentro de tarjetas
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
  const baseClasses =
    'group/btn relative inline-flex select-none items-center justify-center gap-2 rounded-full font-semibold tracking-[-0.01em] ' +
    'transition-all duration-200 ease-out active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ' +
    'disabled:pointer-events-none disabled:opacity-50';

  const variantClasses = {
    primary:
      'bg-primary-600 text-white shadow-[inset_0_1px_0_rgba(255,255,255,.15),0_6px_16px_-6px_rgba(23,63,51,.55)] hover:bg-primary-700 focus-visible:ring-primary-400',
    secondary:
      'bg-accent-500 text-white shadow-[inset_0_1px_0_rgba(255,255,255,.2),0_6px_16px_-6px_rgba(180,70,36,.6)] hover:bg-accent-600 focus-visible:ring-accent-400',
    outline:
      'border-2 border-primary-600/80 bg-transparent text-primary-700 hover:bg-primary-600 hover:text-white focus-visible:ring-primary-400',
    ghost: 'text-gray-700 hover:bg-gray-900/5 hover:text-gray-900 focus-visible:ring-gray-300',
    soft: 'bg-primary-50 text-primary-700 hover:bg-primary-100 focus-visible:ring-primary-300',
    dark: 'bg-gray-900 text-white hover:bg-gray-800 focus-visible:ring-gray-500',
    danger:
      'bg-red-600 text-white shadow-[0_6px_16px_-6px_rgba(220,38,38,.55)] hover:bg-red-700 focus-visible:ring-red-400',
  };

  const sizeClasses = {
    sm: 'h-9 px-4 text-sm',
    md: 'h-11 px-5 text-[15px]',
    lg: 'h-14 px-7 text-base',
  };

  return (
    <button
      className={clsx(baseClasses, variantClasses[variant], sizeClasses[size], className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && (
        <svg className="h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden>
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </button>
  );
};
