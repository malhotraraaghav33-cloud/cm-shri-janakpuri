import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem } from '../../types';
import { PlaceholderBadge } from '../ui/PlaceholderBadge';
import { PlaceholderImage } from '../ui/PlaceholderImage';

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const currentItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const prevActive = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      prevActive?.focus?.();
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!isOpen || activeIndex === null || !currentItem) return null;

  const goPrev = () => onNavigate((activeIndex - 1 + items.length) % items.length);
  const goNext = () => onNavigate((activeIndex + 1) % items.length);

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Media viewer: ${currentItem.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
      onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchStartX === null) return;
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 45) {
          if (diff > 0) goNext();
          else goPrev();
        }
        setTouchStartX(null);
      }}
    >
      <div
        className="fixed inset-0 bg-navy-primary/90 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-4xl bg-white rounded-[8px] border border-border-subtle shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-bg-soft border-b border-border-subtle">
          <div className="min-w-0">
            <p className="text-xs text-text-secondary tabular-nums">
              {currentItem.category} · Item {activeIndex + 1} of {items.length}
            </p>
            <h3 className="text-base font-serif font-semibold text-navy-primary truncate">
              {currentItem.title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="w-10 h-10 rounded-[6px] inline-flex items-center justify-center text-navy-primary hover:bg-white border border-transparent hover:border-border-subtle cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 bg-navy-primary/5">
          <PlaceholderImage
            src={currentItem.imagePath}
            alt={currentItem.title}
            caption={currentItem.caption}
            mediaType={currentItem.mediaType}
            aspectRatio="16/9"
            variant="navy"
          />
          {currentItem.mediaType === 'video' && (
            <p className="mt-3 text-xs text-text-secondary bg-white border border-border-subtle rounded-[6px] px-3.5 py-2">
              Note: Video items currently display a placeholder thumbnail until official school video files are uploaded.
            </p>
          )}
        </div>

        <div className="px-5 py-4 bg-white border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <p className="text-sm text-text-primary">{currentItem.caption}</p>
            <PlaceholderBadge status={currentItem.status} />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous item"
              className="min-h-[40px] px-3 rounded-[6px] border border-border-subtle text-navy-primary hover:bg-bg-soft inline-flex items-center gap-1 text-xs font-medium cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next item"
              className="min-h-[40px] px-3 rounded-[6px] border border-border-subtle text-navy-primary hover:bg-bg-soft inline-flex items-center gap-1 text-xs font-medium cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
