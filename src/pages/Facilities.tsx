import { PageHero } from '../components/layout/PageHero';
import { Card } from '../components/ui/Card';
import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { PlaceholderImage } from '../components/ui/PlaceholderImage';
import { facilitiesData } from '../data/facilities';
import { Seo } from '../lib/seo';

export default function Facilities() {
  return (
    <>
      <Seo
        title="Campus Facilities"
        description="STEM Laboratory, Computer Facilities, School Library, Classrooms, Sports Facilities, Open Gym, and campus infrastructure at Dr. B. R. Ambedkar CM SHRI School, Janakpuri."
      />

      <PageHero
        eyebrow="Campus Infrastructure"
        title="Facilities & Learning Spaces"
        subtitle="Dedicated facility profiles with transparent verification status. Photographs and specifications await administrative confirmation."
        breadcrumbs={[{ label: 'Facilities' }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {facilitiesData.map((fac, idx) => (
            <Card key={fac.id} className="overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-5">
                  <PlaceholderImage
                    src={fac.imagePath}
                    alt={fac.name}
                    caption={fac.imageCaption}
                    aspectRatio="4/3"
                    variant={idx % 2 === 0 ? 'light' : 'warm'}
                    className="h-full rounded-none border-0 border-b lg:border-b-0 lg:border-r border-border-subtle"
                  />
                </div>
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                      {fac.shortTitle}
                    </span>
                    <PlaceholderBadge status={fac.status} />
                  </div>
                  <h2 className="text-2xl font-serif font-semibold text-navy-primary">
                    {fac.name}
                  </h2>
                  <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                    {fac.description}
                  </p>
                  <ul className="pt-2 border-t border-border-subtle space-y-1.5 text-sm text-text-primary">
                    {fac.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="text-gold font-bold" aria-hidden="true">·</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
