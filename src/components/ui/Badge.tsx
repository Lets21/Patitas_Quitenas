import React from 'react';
import { clsx } from 'clsx';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'accent';
  size?: 'sm' | 'md';
  dot?: boolean;
  className?: string;
}

/** Etiqueta con forma de placa de collar (argollita a la izquierda) */
export const Badge: React.FC<BadgeProps> = ({ children, variant = 'default', size = 'md', dot = true, className }) => {
  const v = {
    default: 'bg-gray-100 text-gray-700 border-gray-300',
    success: 'bg-primary-50 text-primary-800 border-primary-300',
    warning: 'bg-sun-100 text-sun-800 border-sun-300',
    danger: 'bg-red-50 text-red-700 border-red-200',
    info: 'bg-clinic-50 text-clinic-700 border-clinic-200',
    accent: 'bg-accent-50 text-accent-700 border-accent-200',
  };
  const s = { sm: 'pl-1.5 pr-2.5 py-0.5 text-[11px]', md: 'pl-2 pr-3 py-1 text-xs' };
  return (
    <span className={clsx('inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border-[1.5px] font-display font-semibold', v[variant], s[size], className)}>
      {dot && <span className="h-2 w-2 rounded-full border-[1.5px] border-current bg-white" aria-hidden />}
      {children}
    </span>
  );
};
