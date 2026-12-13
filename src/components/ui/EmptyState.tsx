import React from 'react';
import { FileSearch } from 'lucide-react';
import { Button } from './Button';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  icon,
}: EmptyStateProps) {
  return (
    <div className="border border-border-subtle bg-bg-soft rounded-[8px] px-6 py-12 text-center">
      <div className="w-12 h-12 rounded-[6px] bg-white border border-border-subtle mx-auto flex items-center justify-center text-navy-primary mb-4">
        {icon ?? <FileSearch className="w-5 h-5" aria-hidden="true" />}
      </div>
      <h3 className="text-lg font-serif font-semibold text-navy-primary">{title}</h3>
      <p className="mt-1.5 text-sm text-text-secondary max-w-md mx-auto">
        {description}
      </p>
      {actionLabel && onAction && (
        <div className="mt-5">
          <Button variant="outline" size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
