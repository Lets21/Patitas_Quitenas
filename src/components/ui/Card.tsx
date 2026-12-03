import React from 'react';
import { clsx } from 'clsx';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  padding?: boolean;
  /** Eleva la tarjeta al pasar el cursor */
  interactive?: boolean;
}

/** Tarjeta base: blanca, borde cálido grueso y esquinas muy redondeadas */
export const Card: React.FC<CardProps> = ({ children, className, padding = true, interactive = false, ...rest }) => (
  <div
    className={clsx(
      'rounded-3xl border-2 border-surface-300 bg-white',
      padding && 'p-6',
      interactive && 'transition-all duration-200 hover:-translate-y-1 hover:border-gray-900 hover:shadow-toy',
      className
    )}
    {...rest}
  >
    {children}
  </div>
);
