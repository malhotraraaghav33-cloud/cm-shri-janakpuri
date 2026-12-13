import { ChevronRight, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({
  items,
  tone = 'dark',
}: {
  items: BreadcrumbItem[];
  tone?: 'dark' | 'light';
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-3">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs">
        <li>
          <Link
            to="/"
            className={
              tone === 'dark'
                ? 'inline-flex items-center gap-1 text-white/75 hover:text-gold transition-colors'
                : 'inline-flex items-center gap-1 text-text-secondary hover:text-navy-primary transition-colors'
            }
          >
            <Home className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              <ChevronRight
                className={tone === 'dark' ? 'w-3.5 h-3.5 text-white/40' : 'w-3.5 h-3.5 text-text-secondary'}
                aria-hidden="true"
              />
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className={
                    tone === 'dark'
                      ? 'text-white/75 hover:text-gold transition-colors'
                      : 'text-text-secondary hover:text-navy-primary transition-colors'
                  }
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={tone === 'dark' ? 'text-gold font-medium' : 'text-navy-primary font-medium'}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
