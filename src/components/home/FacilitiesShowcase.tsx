import { ArrowRight } from 'lucide-react';
import { facilitiesData } from '../../data/facilities';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { PlaceholderBadge } from '../ui/PlaceholderBadge';
import { PlaceholderImage } from '../ui/PlaceholderImage';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function FacilitiesShowcase() {
  return (
    <section className="py-16 sm:py-20 bg-bg-soft border-y border-border-subtle">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Campus & Infrastructure"
            title="Learning Spaces & Facilities"
            subtitle="Structured campus spaces prepared for administrative verification. Confirmed infrastructure details will replace placeholders once approved."
          />
          <Button to="/facilities" variant="primary" size="sm">
            <span>All Facilities</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilitiesData.map((facility, idx) => (
            <Reveal
              key={facility.id}
              delay={idx * 0.04}
              className={idx === 6 ? 'md:col-span-2 lg:col-span-3' : ''}
            >
              <Card hoverable className="overflow-hidden h-full flex flex-col group">
                <PlaceholderImage
                  src={facility.imagePath}
                  alt={facility.name}
                  caption={facility.imageCaption}
                  aspectRatio={idx === 6 ? '16/9' : '4/3'}
                  variant="light"
                  className={
                    idx === 6
                      ? 'rounded-none border-0 border-b border-border-subtle max-h-64'
                      : 'rounded-none border-0 border-b border-border-subtle'
                  }
                />
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-navy-secondary">
                        {facility.shortTitle}
                      </span>
                      <PlaceholderBadge status={facility.status} />
                    </div>
                    <h3 className="text-lg font-serif font-semibold text-navy-primary">
                      {facility.name}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {facility.summary}
                    </p>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
