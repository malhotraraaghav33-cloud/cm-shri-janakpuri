import { ArrowRight } from 'lucide-react';
import { principalMessage } from '../../data/principal';
import { Button } from '../ui/Button';
import { PlaceholderBadge } from '../ui/PlaceholderBadge';
import { PlaceholderImage } from '../ui/PlaceholderImage';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function PrincipalMessage() {
  return (
    <section className="py-16 sm:py-20 bg-bg-soft border-y border-border-subtle">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <Reveal className="lg:col-span-4">
            <PlaceholderImage
              src={principalMessage.imagePath}
              alt={principalMessage.name}
              caption={principalMessage.imageCaption}
              aspectRatio="3/4"
              variant="warm"
              className="max-w-sm mx-auto lg:max-w-none"
            />
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <SectionHeading
                eyebrow="Leadership Desk"
                title="Principal's Message"
              />
              <PlaceholderBadge status={principalMessage.status} />
            </div>

            <blockquote className="text-lg sm:text-xl font-serif italic text-navy-primary leading-relaxed py-4 border-y border-border-subtle max-w-[62ch]">
              “{principalMessage.excerpt}”
            </blockquote>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <div>
                <p className="font-serif font-semibold text-base text-navy-primary">
                  Principal (name to be confirmed)
                </p>
                <p className="text-xs text-text-secondary">
                  {principalMessage.designation} · Dr. B. R. Ambedkar CM SHRI School, Janakpuri
                </p>
              </div>
              <Button to="/about#principal-message" variant="outline" size="sm">
                <span>Read More</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
