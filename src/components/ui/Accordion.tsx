import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface AccordionItemData {
  id: string;
  title: string;
  subtitle?: string;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItemData[];
  allowMultiple?: boolean;
  defaultOpenIds?: string[];
  className?: string;
}

export function Accordion({
  items,
  allowMultiple = false,
  defaultOpenIds = [],
  className,
}: AccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenIds);

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (isOpen) {
        return prev.filter((item) => item !== id);
      }
      return allowMultiple ? [...prev, id] : [id];
    });
  };

  return (
    <div className={cn('divide-y divide-border-subtle border border-border-subtle rounded-[6px] bg-white', className)}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const headingId = `accordion-head-${item.id}`;
        const panelId = `accordion-panel-${item.id}`;

        return (
          <div key={item.id}>
            <h3 className="m-0 font-sans">
              <button
                id={headingId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-bg-soft transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-gold cursor-pointer"
              >
                <div className="min-w-0">
                  <span className="block text-sm sm:text-base font-semibold text-navy-primary">
                    {item.title}
                  </span>
                  {item.subtitle && (
                    <span className="block text-xs text-text-secondary mt-0.5">
                      {item.subtitle}
                    </span>
                  )}
                </div>
                <ChevronDown
                  className={cn(
                    'w-4 h-4 text-navy-primary shrink-0 transition-transform duration-200',
                    isOpen && 'rotate-180'
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={headingId}
                className="px-5 pb-5 pt-1 text-sm text-text-primary leading-relaxed border-t border-border-subtle/60 bg-white"
              >
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
