import { useState } from 'react';
import { Camera, Film } from 'lucide-react';
import { cn } from '../../lib/utils';

interface PlaceholderImageProps {
  src?: string;
  alt: string;
  caption: string;
  aspectRatio?: '4/3' | '3/4' | '16/9' | '1/1' | 'auto';
  mediaType?: 'image' | 'video';
  variant?: 'navy' | 'light' | 'warm';
  priority?: boolean;
  className?: string;
}

const aspectMap = {
  '4/3': 'aspect-[4/3]',
  '3/4': 'aspect-[3/4]',
  '16/9': 'aspect-video',
  '1/1': 'aspect-square',
  auto: '',
};

export function PlaceholderImage({
  src,
  alt,
  caption,
  aspectRatio = '4/3',
  mediaType = 'image',
  variant = 'light',
  priority = false,
  className,
}: PlaceholderImageProps) {
  const [hasError, setHasError] = useState(false);

  const showImage = Boolean(src) && !hasError;

  const surfaceStyles =
    variant === 'navy'
      ? 'bg-navy-secondary text-white/90 border-white/15'
      : variant === 'warm'
      ? 'bg-bg-warm text-navy-primary border-gold/30'
      : 'bg-bg-soft text-navy-primary border-border-subtle';

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-[6px] border select-none flex flex-col items-center justify-center',
        aspectMap[aspectRatio],
        surfaceStyles,
        className
      )}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center">
          {/* Subtle architectural frame lines */}
          <div
            className={cn(
              'absolute inset-3 rounded-[4px] border border-dashed pointer-events-none',
              variant === 'navy' ? 'border-white/15' : 'border-navy-primary/15'
            )}
            aria-hidden="true"
          />
          <div
            className={cn(
              'w-11 h-11 rounded-[6px] flex items-center justify-center mb-3 border',
              variant === 'navy'
                ? 'bg-navy-primary border-gold/40 text-gold'
                : 'bg-white border-border-subtle text-navy-primary'
            )}
          >
            {mediaType === 'video' ? (
              <Film className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Camera className="w-5 h-5" aria-hidden="true" />
            )}
          </div>
          <p
            className={cn(
              'text-xs sm:text-sm font-medium max-w-[26ch] leading-snug',
              variant === 'navy' ? 'text-white/90' : 'text-navy-primary'
            )}
          >
            {caption}
          </p>
          <span
            className={cn(
              'mt-1.5 text-[11px]',
              variant === 'navy' ? 'text-white/60' : 'text-text-secondary'
            )}
          >
            {mediaType === 'video' ? 'Video media placeholder' : 'Official school photograph awaited'}
          </span>
        </div>
      )}
    </div>
  );
}
