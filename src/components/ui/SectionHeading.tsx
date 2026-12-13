import { cn } from '../../lib/utils';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  tone = 'light',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl',
        className
      )}
    >
      <div
        className={cn(
          'inline-flex items-center gap-2.5 mb-3',
          align === 'center' && 'justify-center'
        )}
      >
        <span className="h-[1.5px] w-7 bg-gold inline-block" aria-hidden="true" />
        <span
          className={cn(
            'text-xs font-semibold tracking-wider uppercase',
            tone === 'dark' ? 'text-gold' : 'text-navy-secondary'
          )}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        className={cn(
          'text-2xl sm:text-3xl lg:text-[2.25rem] font-serif font-semibold leading-tight tracking-tight',
          tone === 'dark' ? 'text-white' : 'text-navy-primary'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-3 text-base leading-relaxed max-w-[65ch]',
            align === 'center' && 'mx-auto',
            tone === 'dark' ? 'text-white/80' : 'text-text-secondary'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
