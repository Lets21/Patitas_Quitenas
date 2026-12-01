import React from 'react';
import { clsx } from 'clsx';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'accent';
  size?: 'sm' | 'md';
  /** Muestra un punto de color antes del texto */
  dot?: boolean;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  dot = false,
  className,
}) => {
  const variantClasses = {
    default: 'bg-gray-100 text-gray-700 ring-gray-200',
    success: 'bg-primary-50 text-primary-700 ring-primary-200',
    warning: 'bg-amber-50 text-amber-800 ring-amber-200',
    danger: 'bg-red-50 text-red-700 ring-red-200',
    info: 'bg-clinic-50 text-clinic-700 ring-clinic-200',
    accent: 'bg-accent-50 text-accent-700 ring-accent-200',
  };
  const dotClasses = {
    default: 'bg-gray-400',
    success: 'bg-primary-500',
    warning: 'bg-amber-500',
    danger: 'bg-red-500',
    info: 'bg-clinic-500',
    accent: 'bg-accent-500',
  };
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[11px]',
    md: 'px-2.5 py-1 text-xs',
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full font-semibold ring-1 ring-inset',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {dot && <span className={clsx('h-1.5 w-1.5 rounded-full', dotClasses[variant])} />}
      {children}
    </span>
  );
};
