import { ArrowRight, Cpu, FlaskConical, Globe, Laptop } from 'lucide-react';
import { Button } from '../ui/Button';
import { PlaceholderBadge } from '../ui/PlaceholderBadge';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const stemHighlights = [
  {
    icon: FlaskConical,
    title: 'STEM Laboratory Inauguration',
    description:
      'Dedicated laboratory environment referenced in school updates for practical science and interdisciplinary exploration.',
  },
  {
    icon: Cpu,
    title: 'Robotics Participation',
    description:
      'Hands-on student robotics engagement encouraging teamwork, engineering design, and algorithmic thinking.',
  },
  {
    icon: Globe,
    title: 'WRO–Related Achievement',
    description:
      'Publicly referenced milestone associated with World Robot Olympiad participation—draft note pending verification.',
  },
  {
    icon: Laptop,
    title: 'Technology-Based Learning',
    description:
      'Classroom integration of computing tools and digital problem-solving across Middle and Senior Secondary stages.',
  },
];

export function StemSpotlight() {
  return (
    <section className="py-16 sm:py-24 bg-navy-primary text-white relative overflow-hidden">
      {/* Abstract Geometric Circuit SVG Line Art */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.09] pointer-events-none"
        viewBox="0 0 1200 600"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          d="M0 120H240L310 190H540M680 90H880L950 160H1200M120 480H360L440 400H720L800 480H1080"
          stroke="#B89555"
          strokeWidth="1.2"
        />
        <path
          d="M200 0V120M540 190V360L620 440V600M880 0V90M950 160V320H1120"
          stroke="#FFFFFF"
          strokeWidth="0.8"
        />
        <circle cx="310" cy="190" r="4" stroke="#B89555" strokeWidth="1.5" />
        <circle cx="540" cy="190" r="4" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="880" cy="90" r="4" stroke="#B89555" strokeWidth="1.5" />
        <circle cx="720" cy="400" r="4" stroke="#B89555" strokeWidth="1.5" />
      </svg>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-4">
            <SectionHeading
              eyebrow="Innovation & STEM"
              title="Scientific Curiosity & Technology-Based Learning"
              subtitle="Draft highlights reflecting publicly mentioned STEM and robotics initiatives at the school. Exact dates, categories, and outcomes are marked for verification."
              tone="dark"
            />
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Button to="/achievements" variant="gold">
              <span>View Achievements</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <Button to="/facilities" variant="gold-outline">
              Explore Facilities
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stemHighlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="h-full rounded-[6px] border border-white/15 bg-navy-secondary/80 p-6 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-[6px] bg-navy-primary border border-gold/50 text-gold flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-serif font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-white/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div>
                    <PlaceholderBadge
                      status="to_be_verified"
                      tone="dark"
                      customLabel="Details to be verified"
                    />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
