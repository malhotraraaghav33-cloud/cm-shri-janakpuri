import { Award, Cpu, GraduationCap, Users } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const highlights = [
  {
    icon: GraduationCap,
    title: 'Classes VI–XII',
    subtitle: 'Senior Secondary Institution',
    note: 'Middle, Secondary & Senior Secondary stages under DoE, GNCTD.',
  },
  {
    icon: Users,
    title: 'Co-educational',
    subtitle: 'Inclusive Learning Community',
    note: 'Equal academic and co-curricular opportunities for all learners.',
  },
  {
    icon: Cpu,
    title: 'Robotics & STEM Learning',
    subtitle: 'Technology-Enabled Inquiry',
    note: 'Hands-on laboratory exploration and robotics initiatives (details to be verified).',
  },
  {
    icon: Award,
    title: 'Student Achievements',
    subtitle: 'Academic & Co-Curricular Spirit',
    note: 'Participation across robotics, quiz forums, sports, and cultural programmes.',
  },
];

export function HighlightsStats() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeading
          eyebrow="School Overview"
          title="Key Highlights"
          subtitle="Verified core attributes of Dr. B. R. Ambedkar CM SHRI School, DESU Colony, Janakpuri—without unverified figures or counts."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="h-full border border-border-subtle rounded-[6px] bg-bg-soft p-6 flex flex-col justify-between gap-4 hover:border-navy-primary/30 transition-colors">
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-[6px] bg-navy-primary text-gold flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-xl font-serif font-semibold text-navy-primary">
                        {item.title}
                      </h3>
                      <p className="text-xs font-medium text-gold mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {item.note}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
