import { PageHero } from '../components/layout/PageHero';
import { Card } from '../components/ui/Card';
import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { PlaceholderImage } from '../components/ui/PlaceholderImage';
import { studentLifeData } from '../data/studentLife';
import { Seo } from '../lib/seo';

export default function StudentLife() {
  return (
    <>
      <Seo
        title="Student Life"
        description="Sports, cultural programmes, clubs, student council, competitions, educational visits, and community activities at Dr. B. R. Ambedkar CM SHRI School, Janakpuri."
      />

      <PageHero
        eyebrow="Co-Curricular Life"
        title="Student Life & Holistic Growth"
        subtitle="Co-curricular pillars nurturing leadership, creativity, teamwork, and civic engagement across Classes VI–XII."
        breadcrumbs={[{ label: 'Student Life' }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {studentLifeData.map((area, idx) => (
            <div
              key={area.id}
              id={area.id}
              className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-12 border-b border-border-subtle last:border-b-0 last:pb-0"
            >
              <div className={idx % 2 === 1 ? 'lg:col-span-5 lg:order-2' : 'lg:col-span-5'}>
                <PlaceholderImage
                  src={area.imagePath}
                  alt={area.title}
                  caption={area.imageCaption}
                  aspectRatio="4/3"
                  variant={idx % 2 === 0 ? 'light' : 'warm'}
                />
              </div>

              <div className={idx % 2 === 1 ? 'lg:col-span-7 lg:order-1 space-y-4' : 'lg:col-span-7 space-y-4'}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                    0{idx + 1}. Student Life Pillar
                  </span>
                  <PlaceholderBadge status={area.status} />
                </div>

                <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-navy-primary">
                  {area.title}
                </h2>
                <p className="text-text-secondary leading-relaxed max-w-[65ch]">
                  {area.fullDesc}
                </p>

                <Card className="p-5 bg-bg-soft space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-navy-primary">
                    Key Activities
                  </h3>
                  <ul className="space-y-1.5 text-sm text-text-secondary">
                    {area.activities.map((act) => (
                      <li key={act} className="flex items-start gap-2">
                        <span className="text-gold font-bold" aria-hidden="true">·</span>
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
