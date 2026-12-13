import React from 'react';
import { cn } from '../../lib/utils';

interface FieldProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}

export function FormField({
  label,
  htmlFor,
  required,
  error,
  hint,
  children,
}: FieldProps) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={htmlFor}
        className="block text-sm font-medium text-navy-primary"
      >
        {label}
        {required && (
          <span className="text-red-700 ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p className="text-xs text-text-secondary">{hint}</p>
      )}
      {error && (
        <p role="alert" className="text-xs font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

const inputBase =
  'w-full rounded-[6px] border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/70 focus:outline-none focus:border-navy-primary focus:ring-2 focus:ring-navy-primary/15 transition-colors min-h-[44px]';

export function Input({
  className,
  hasError,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { hasError?: boolean }) {
  return (
    <input
      className={cn(
        inputBase,
        hasError && 'border-red-600 focus:border-red-600 focus:ring-red-600/15',
        className
      )}
      {...props}
    />
  );
}

export function Textarea({
  className,
  hasError,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { hasError?: boolean }) {
  return (
    <textarea
      className={cn(
        inputBase,
        'min-h-[112px] resize-y',
        hasError && 'border-red-600 focus:border-red-600 focus:ring-red-600/15',
        className
      )}
      {...props}
    />
  );
}

export function Select({
  className,
  hasError,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { hasError?: boolean }) {
  return (
    <select
      className={cn(
        inputBase,
        hasError && 'border-red-600 focus:border-red-600 focus:ring-red-600/15',
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}
