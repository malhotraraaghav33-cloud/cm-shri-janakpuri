import React from 'react';
import { cn } from '../../lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
}

export function Card({ children, className, hoverable = false }: CardProps) {
  return (
    <div
      className={cn(
        'bg-white border border-border-subtle rounded-[6px]',
        hoverable &&
          'transition-all duration-200 hover:shadow-[0_10px_28px_-8px_rgba(20,44,78,0.12)] hover:border-navy-primary/25',
        className
      )}
    >
      {children}
    </div>
  );
}
