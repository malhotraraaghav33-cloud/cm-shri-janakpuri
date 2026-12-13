import { ArrowUp } from 'lucide-react';
import { useScrollPosition } from '../../hooks/useScrollPosition';

export function BackToTop() {
  const scrollY = useScrollPosition();
  if (scrollY < 420) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-5 right-5 z-30 w-11 h-11 rounded-[6px] bg-navy-primary text-white border border-gold/60 shadow-lg inline-flex items-center justify-center hover:bg-navy-secondary transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      <ArrowUp className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}
