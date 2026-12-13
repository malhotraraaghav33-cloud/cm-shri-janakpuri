import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'gold'
  | 'gold-outline'
  | 'outline'
  | 'ghost';

type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined;
  };

type LinkButtonProps = BaseProps & {
  to: string;
  onClick?: () => void;
  ariaLabel?: string;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-navy-primary text-white hover:bg-navy-secondary border border-navy-primary',
  secondary:
    'bg-bg-soft text-navy-primary hover:bg-bg-warm border border-border-subtle',
  gold:
    'bg-gold text-white hover:bg-gold-hover border border-gold font-medium',
  'gold-outline':
    'bg-transparent text-white border border-gold hover:bg-gold/15',
  outline:
    'bg-white text-navy-primary border border-navy-primary/25 hover:border-navy-primary hover:bg-bg-soft',
  ghost:
    'bg-transparent text-navy-primary hover:bg-bg-soft border border-transparent',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-xs min-h-[36px]',
  md: 'px-5 py-2.5 text-sm min-h-[44px]',
  lg: 'px-6 py-3 text-sm min-h-[48px]',
};

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-[6px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  to,
  ...rest
}: ButtonProps | LinkButtonProps) {
  const classes = cn(baseClasses, variantClasses[variant], sizeClasses[size], className);

  if (typeof to === 'string') {
    const { onClick, ariaLabel } = rest as LinkButtonProps;
    return (
      <Link to={to} onClick={onClick} aria-label={ariaLabel} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
