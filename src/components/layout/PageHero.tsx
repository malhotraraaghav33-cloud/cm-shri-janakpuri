import { BreadcrumbItem, Breadcrumbs } from './Breadcrumbs';

interface PageHeroProps {
  title: string;
  subtitle: string;
  eyebrow?: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageHero({ title, subtitle, eyebrow, breadcrumbs }: PageHeroProps) {
  return (
    <section className="bg-navy-primary text-white border-b border-gold/30 relative overflow-hidden">
      {/* Subtle geometric line ornament */}
      <svg
        className="absolute right-0 top-0 h-full w-1/2 text-white/[0.04] pointer-events-none"
        viewBox="0 0 400 240"
        fill="none"
        aria-hidden="true"
      >
        <path d="M80 0L400 240M160 0L400 180M240 0L400 120" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 relative z-10">
        <Breadcrumbs items={breadcrumbs} tone="dark" />
        {eyebrow && (
          <div className="inline-flex items-center gap-2 mb-2.5">
            <span className="h-[1.5px] w-6 bg-gold inline-block" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-wider uppercase text-gold">
              {eyebrow}
            </span>
          </div>
        )}
        <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-serif font-semibold text-white leading-tight max-w-3xl">
          {title}
        </h1>
        <p className="mt-3 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
