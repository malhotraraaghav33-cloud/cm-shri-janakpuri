import { AlertCircle, Clock } from 'lucide-react';
import { VerificationStatus } from '../../types';
import { cn } from '../../lib/utils';

interface PlaceholderBadgeProps {
  status: VerificationStatus;
  customLabel?: string;
  tone?: 'light' | 'dark';
  className?: string;
}

export function PlaceholderBadge({
  status,
  customLabel,
  tone = 'light',
  className,
}: PlaceholderBadgeProps) {
  if (status === 'verified') {
    return null;
  }

  const label =
    customLabel ??
    (status === 'to_be_verified'
      ? 'Details to be verified'
      : 'Placeholder – to be confirmed by school administration');

  const Icon = status === 'to_be_verified' ? Clock : AlertCircle;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-[4px] px-2.5 py-1 text-[11px] leading-tight font-medium border',
        tone === 'dark'
          ? 'bg-white/10 text-bg-warm border-gold/40'
          : 'bg-bg-warm text-navy-primary border-gold/45',
        className
      )}
    >
      <Icon className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
