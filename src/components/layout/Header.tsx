import { useCallback, useState } from 'react';
import { ChevronDown, FileCheck2, Menu, Search } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { navigationItems } from '../../data/navigation';
import { siteConfig } from '../../data/siteConfig';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { cn } from '../../lib/utils';
import { SearchDialog } from '../features/SearchDialog';
import { Button } from '../ui/Button';
import { MobileMenu } from './MobileMenu';

export function SchoolCrest({ className }: { className?: string }) {
  if (siteConfig.logoPath) {
    return (
      <img
        src={siteConfig.logoPath}
        alt="CM SHRI School official logo"
        referrerPolicy="no-referrer"
        className={cn(
          'w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover bg-white border border-gold/70 shrink-0 shadow-xs',
          className
        )}
      />
    );
  }

  return (
    <div
      className={cn(
        'w-11 h-11 sm:w-12 sm:h-12 rounded-[6px] bg-navy-primary text-white flex items-center justify-center border border-gold/70 shrink-0 relative overflow-hidden shadow-xs',
        className
      )}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 48 48"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer shield frame */}
        <path
          d="M24 3L41 9V23C41 33.2 33.6 41.2 24 44.5C14.4 41.2 7 33.2 7 23V9L24 3Z"
          fill="#1D3557"
          stroke="#B89555"
          strokeWidth="1.4"
        />
        {/* Rising sun / knowledge rays */}
        <path
          d="M19 15.5C19 13 21.2 11 24 11C26.8 11 29 13 29 15.5"
          stroke="#B89555"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path d="M24 7.5V9.5M17.5 9.8L18.8 11.2M30.5 9.8L29.2 11.2" stroke="#B89555" strokeWidth="1.1" strokeLinecap="round" />
        {/* Open book */}
        <path
          d="M14.5 17.5C17.5 16.5 21 17 24 18.8C27 17 30.5 16.5 33.5 17.5V24.5C30.5 23.6 27 24 24 25.6C21 24 17.5 23.6 14.5 24.5V17.5Z"
          fill="#FFFFFF"
          fillOpacity="0.14"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M24 18.8V25.6" stroke="#B89555" strokeWidth="1.1" />
        {/* CM SHRI Banner */}
        <rect x="9.5" y="28.5" width="29" height="8.5" rx="1.5" fill="#B89555" />
        <text
          x="24"
          y="34.5"
          textAnchor="middle"
          fill="#142C4E"
          fontFamily="Inter, sans-serif"
          fontWeight="800"
          fontSize="6.4"
          letterSpacing="0.45"
        >
          CM SHRI
        </text>
      </svg>
    </div>
  );
}

export function Header() {
  const scrollY = useScrollPosition();
  const { pathname } = useLocation();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const closeMobile = useCallback(() => setMobileOpen(false), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  const isScrolled = scrollY > 12;

  return (
    <>
      {/* Desktop Institutional Utility Strip (non-sticky so mobile sticky height stays minimal) */}
      <div className="hidden lg:block bg-bg-soft border-b border-border-subtle text-xs text-text-secondary">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 tabular-nums">
            <span>{siteConfig.department}</span>
            <span aria-hidden="true">·</span>
            <span>School ID: {siteConfig.schoolId}</span>
            <span aria-hidden="true">·</span>
            <span>UDISE: {siteConfig.udiseCode}</span>
          </div>
          <div className="flex items-center gap-5">
            <Link
              to="/mandatory-disclosure"
              className="inline-flex items-center gap-1.5 font-medium text-navy-primary hover:text-gold transition-colors"
            >
              <FileCheck2 className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
              <span>Mandatory Public Disclosure</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={cn(
          'sticky top-0 z-40 bg-white/98 backdrop-blur-xs border-b border-border-subtle transition-shadow duration-200',
          isScrolled && 'shadow-[0_6px_24px_-8px_rgba(20,44,78,0.14)]'
        )}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Brand Logo & School Name */}
          <Link
            to="/"
            className="flex items-center gap-3 min-w-0 shrink-0 focus-visible:outline-2 focus-visible:outline-gold rounded-[4px]"
          >
            <SchoolCrest />
            <div className="min-w-0">
              <span className="block font-serif font-bold text-sm sm:text-base text-navy-primary leading-tight truncate max-w-[210px] sm:max-w-none">
                {siteConfig.officialName}
              </span>
              <span className="block text-[11px] text-text-secondary leading-tight truncate">
                DESU Colony, Janakpuri · New Delhi – 110058
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-1"
          >
            {navigationItems.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isActive =
                item.to === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.to);
              const isOpen = openDropdown === item.label;

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => hasChildren && setOpenDropdown(item.label)}
                  onMouseLeave={() => hasChildren && setOpenDropdown(null)}
                >
                  <div className="flex items-center">
                    <Link
                      to={item.to}
                      aria-haspopup={hasChildren ? 'true' : undefined}
                      aria-expanded={hasChildren ? isOpen : undefined}
                      onFocus={() => hasChildren && setOpenDropdown(item.label)}
                      className={cn(
                        'relative inline-flex items-center gap-1 px-2.5 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors rounded-[4px] focus-visible:outline-2 focus-visible:outline-gold',
                        isActive
                          ? 'text-navy-primary font-semibold'
                          : 'text-text-primary hover:text-navy-primary'
                      )}
                    >
                      <span>{item.label}</span>
                      {hasChildren && (
                        <ChevronDown
                          className={cn(
                            'w-3.5 h-3.5 text-text-secondary transition-transform duration-150',
                            isOpen && 'rotate-180 text-navy-primary'
                          )}
                          aria-hidden="true"
                        />
                      )}
                      {isActive && (
                        <span
                          className="absolute left-2.5 right-2.5 bottom-1 h-[2px] bg-gold"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  </div>

                  {hasChildren && isOpen && item.children && (
                    <div
                      onKeyDown={(e) => {
                        if (e.key === 'Escape') setOpenDropdown(null);
                      }}
                      className="absolute left-0 top-full pt-1 w-64 z-50"
                    >
                      <div className="bg-white border border-border-subtle rounded-[6px] shadow-xl py-2">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.label}
                            to={sub.to}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-4 py-2.5 text-xs font-medium text-text-primary hover:bg-bg-soft hover:text-navy-primary transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-gold"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open website search"
              className="w-10 h-10 rounded-[6px] inline-flex items-center justify-center text-navy-primary hover:bg-bg-soft border border-border-subtle transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-gold"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>

            <Button
              to="/notices"
              variant="gold"
              size="sm"
              className="hidden sm:inline-flex min-h-[40px] px-4 text-xs"
            >
              Official Notices
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="xl:hidden w-11 h-11 rounded-[6px] inline-flex items-center justify-center text-navy-primary hover:bg-bg-soft border border-border-subtle transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={closeMobile}
        onOpenSearch={() => setSearchOpen(true)}
      />
      <SearchDialog isOpen={searchOpen} onClose={closeSearch} />
    </>
  );
}
