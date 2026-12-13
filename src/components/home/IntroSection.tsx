import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { Button } from '../ui/Button';
import { PlaceholderImage } from '../ui/PlaceholderImage';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function IntroSection() {
  const [img1, img2, img3] = siteConfig.introImages;

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-5">
            <SectionHeading
              eyebrow="Institutional Identity"
              title="Welcome to CM SHRI DESU Colony Janakpuri"
            />
            <div className="space-y-4 text-text-secondary leading-relaxed max-w-[65ch]">
              <p>
                <strong className="text-navy-primary font-semibold">
                  {siteConfig.officialName}
                </strong>{' '}
                is a Delhi Government co-educational Senior Secondary school
                operating under the Directorate of Education, Government of NCT
                of Delhi, serving students across Classes VI to XII.
              </p>
              <p>
                Located in DESU Colony, Janakpuri, New Delhi – 110058, the
                school is dedicated to cultivating an inclusive, disciplined, and
                intellectually curious learning environment where foundational
                scholarship meets scientific inquiry and co-curricular growth.
              </p>
              <p className="text-sm bg-bg-soft border border-border-subtle rounded-[6px] px-4 py-3 text-text-primary">
                This introductory text is structured in <code className="text-navy-primary font-medium">siteConfig.ts</code> so the school administration can refine or expand the narrative directly.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <Button to="/about" variant="primary">
                <span>About Our School</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button to="/mandatory-disclosure" variant="outline">
                Mandatory Public Disclosure
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <PlaceholderImage
                src={img1.imagePath}
                alt={img1.caption}
                caption={img1.caption}
                aspectRatio="4/3"
                variant="light"
              />
              <PlaceholderImage
                src={img2.imagePath}
                alt={img2.caption}
                caption={img2.caption}
                aspectRatio="4/3"
                variant="warm"
              />
              <div className="col-span-2">
                <PlaceholderImage
                  src={img3.imagePath}
                  alt={img3.caption}
                  caption={img3.caption}
                  aspectRatio="16/9"
                  variant="light"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
