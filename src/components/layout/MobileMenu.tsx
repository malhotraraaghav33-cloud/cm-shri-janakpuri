import { useEffect, useRef, useState } from 'react';
import { ChevronDown, FileCheck2, Search, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { navigationItems } from '../../data/navigation';
import { siteConfig } from '../../data/siteConfig';
import { cn } from '../../lib/utils';
import { Button } from '../ui/Button';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
}

export function MobileMenu({ isOpen, onClose, onOpenSearch }: MobileMenuProps) {
  const [expandedLabel, setExpandedLabel] = useState<string | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const prevActive = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 xl:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div className="fixed inset-0 bg-navy-primary/60" onClick={onClose} />
      <div
        ref={drawerRef}
        className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-2xl flex flex-col border-l border-border-subtle"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-border-subtle bg-bg-soft">
          <div>
            <p className="font-serif font-semibold text-sm text-navy-primary">
              {siteConfig.officialName}
            </p>
            <p className="text-xs text-text-secondary">
              DESU Colony, Janakpuri · Classes VI–XII
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="w-11 h-11 rounded-[6px] inline-flex items-center justify-center text-navy-primary hover:bg-white border border-transparent hover:border-border-subtle cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-3 border-b border-border-subtle flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSearch();
            }}
            className="flex-1 min-h-[44px] px-3.5 rounded-[6px] border border-border-subtle bg-bg-soft text-left text-sm text-text-secondary inline-flex items-center gap-2 hover:border-navy-primary/30 cursor-pointer"
          >
            <Search className="w-4 h-4 text-navy-primary" aria-hidden="true" />
            <span>Search website...</span>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-4" aria-label="Mobile menu">
          <ul className="space-y-1">
            {navigationItems.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isExpanded = expandedLabel === item.label;

              if (!hasChildren) {
                return (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      onClick={onClose}
                      className="flex items-center min-h-[44px] px-3 py-2.5 rounded-[6px] text-sm font-medium text-navy-primary hover:bg-bg-soft"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }

              return (
                <li key={item.label} className="border-b border-border-subtle/50 pb-1">
                  <div className="flex items-center justify-between">
                    <Link
                      to={item.to}
                      onClick={onClose}
                      className="flex-1 flex items-center min-h-[44px] px-3 py-2.5 rounded-[6px] text-sm font-medium text-navy-primary hover:bg-bg-soft"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-label={`Toggle ${item.label} submenu`}
                      onClick={() =>
                        setExpandedLabel(isExpanded ? null : item.label)
                      }
                      className="w-11 h-11 rounded-[6px] inline-flex items-center justify-center text-navy-primary hover:bg-bg-soft cursor-pointer"
                    >
                      <ChevronDown
                        className={cn(
                          'w-4 h-4 transition-transform duration-150',
                          isExpanded && 'rotate-180'
                        )}
                      />
                    </button>
                  </div>
                  {isExpanded && item.children && (
                    <ul className="pl-5 pr-2 pb-2 space-y-1">
                      {item.children.map((sub) => (
                        <li key={sub.label}>
                          <Link
                            to={sub.to}
                            onClick={onClose}
                            className="flex items-center min-h-[40px] px-3 py-2 rounded-[4px] text-xs font-medium text-text-secondary hover:text-navy-primary hover:bg-bg-soft"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-4 border-t border-border-subtle bg-bg-soft space-y-2.5">
          <Link
            to="/mandatory-disclosure"
            onClick={onClose}
            className="flex items-center justify-center gap-2 min-h-[44px] w-full px-4 py-2 rounded-[6px] border border-border-subtle bg-white text-xs font-semibold text-navy-primary hover:border-navy-primary/40"
          >
            <FileCheck2 className="w-4 h-4 text-gold" aria-hidden="true" />
            Mandatory Public Disclosure
          </Link>
          <Button
            to="/notices"
            variant="gold"
            className="w-full"
            onClick={onClose}
          >
            Official Notices
          </Button>
        </div>
      </div>
    </div>
  );
}
