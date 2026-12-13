import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { searchSiteContent } from '../../services/api';
import { SearchResultItem } from '../../types';
import { EmptyState } from '../ui/EmptyState';

interface SearchDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchDialog({ isOpen, onClose }: SearchDialogProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setResults([]);
      setHasSearched(false);
      return;
    }

    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      setHasSearched(false);
      return;
    }

    let cancelled = false;
    searchSiteContent(trimmed).then((items) => {
      if (!cancelled) {
        setResults(items);
        setHasSearched(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [query, isOpen]);

  if (!isOpen) return null;

  const handleSelect = (to: string) => {
    onClose();
    navigate(to);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search school website"
    >
      <div
        className="fixed inset-0 bg-navy-primary/65 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        className="relative z-10 w-full max-w-2xl bg-white rounded-[8px] border border-border-subtle shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border-subtle bg-bg-soft">
          <Search className="w-5 h-5 text-navy-primary shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, notices, events, achievements, or facilities..."
            aria-label="Search query"
            className="w-full bg-transparent text-sm sm:text-base text-text-primary placeholder:text-text-secondary focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-9 h-9 rounded-[6px] inline-flex items-center justify-center text-text-secondary hover:text-navy-primary hover:bg-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4">
          {!query.trim() ? (
            <div className="py-6 px-2 text-center">
              <p className="text-sm text-text-secondary">
                Try searching for <span className="font-medium text-navy-primary">STEM</span>,{' '}
                <span className="font-medium text-navy-primary">Admissions</span>,{' '}
                <span className="font-medium text-navy-primary">Disclosure</span>, or{' '}
                <span className="font-medium text-navy-primary">Examination</span>.
              </p>
            </div>
          ) : hasSearched && results.length === 0 ? (
            <EmptyState
              title="No matching records found"
              description={`No pages, notices, events, or achievements matched "${query}".`}
              actionLabel="Clear search"
              onAction={() => setQuery('')}
            />
          ) : (
            <ul className="divide-y divide-border-subtle" role="list">
              {results.map((item) => (
                <li key={`${item.type}-${item.id}`}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item.to)}
                    className="w-full flex items-center justify-between gap-4 py-3 px-3 text-left rounded-[6px] hover:bg-bg-soft transition-colors cursor-pointer group"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-text-secondary">
                        <span className="font-semibold text-gold">{item.type}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{item.subtitle}</span>
                      </div>
                      <p className="text-sm font-medium text-navy-primary mt-0.5 truncate group-hover:underline">
                        {item.title}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-text-secondary group-hover:text-navy-primary shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
