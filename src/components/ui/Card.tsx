import React from 'react';
import { clsx } from 'clsx';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  padding?: boolean;
  /** Eleva la tarjeta al pasar el cursor (para tarjetas clicables) */
  interactive?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  padding = true,
  interactive = false,
  ...rest
}) => {
  return (
    <div
      className={clsx(
        'rounded-2xl border border-gray-200/70 bg-white shadow-soft',
        padding && 'p-6',
        interactive && 'transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift',
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
};
