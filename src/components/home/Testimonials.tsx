import { Quote } from 'lucide-react';
import { testimonialsData } from '../../data/testimonials';
import { Card } from '../ui/Card';
import { PlaceholderBadge } from '../ui/PlaceholderBadge';
import { SectionHeading } from '../ui/SectionHeading';

export function Testimonials() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeading
          eyebrow="Community Voices"
          title="Parent & Student Perspectives"
          subtitle="Sample placeholder cards provided so verified community reflections can be added later. No fabricated quotes are presented as real feedback."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonialsData.map((item) => (
            <Card key={item.id} className="p-6 flex flex-col justify-between gap-5 bg-bg-soft">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <Quote className="w-5 h-5 text-gold" aria-hidden="true" />
                  <PlaceholderBadge
                    status={item.status}
                    customLabel="Sample testimonial – replace with real feedback"
                  />
                </div>
                <p className="text-sm text-text-primary leading-relaxed italic font-serif">
                  “{item.quote}”
                </p>
              </div>
              <div className="pt-3 border-t border-border-subtle">
                <p className="text-sm font-semibold text-navy-primary">
                  {item.authorLabel}
                </p>
                <p className="text-xs text-text-secondary">{item.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
