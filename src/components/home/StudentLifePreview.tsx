import {
  ArrowRight,
  Compass,
  Drama,
  HeartHandshake,
  Lightbulb,
  Medal,
  Trophy,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const studentLifeTiles = [
  {
    title: 'Sports',
    desc: 'Athletics, outdoor games, and house tournaments.',
    to: '/student-life#sports',
    icon: Medal,
  },
  {
    title: 'Cultural Programmes',
    desc: 'Music, theatre, assembly presentations, and celebrations.',
    to: '/student-life#cultural',
    icon: Drama,
  },
  {
    title: 'Student Council',
    desc: 'Peer leadership, house prefects, and student voice.',
    to: '/student-life#clubs',
    icon: Users,
  },
  {
    title: 'Competitions',
    desc: 'Quizzes, robotics challenges, debates, and olympiads.',
    to: '/student-life#competitions',
    icon: Trophy,
  },
  {
    title: 'Clubs & Societies',
    desc: 'STEM, literary, eco, and creative learning forums.',
    to: '/student-life#clubs',
    icon: Lightbulb,
  },
  {
    title: 'Educational Activities',
    desc: 'Exhibitions, guest workshops, and field visits.',
    to: '/student-life#visits',
    icon: Compass,
  },
  {
    title: 'Community Engagement',
    desc: 'Civic awareness, sustainability, and outreach drives.',
    to: '/student-life#community',
    icon: HeartHandshake,
  },
];

export function StudentLifePreview() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Beyond The Classroom"
            title="Student Life & Co-Curricular Culture"
            subtitle="Co-curricular pillars supporting balanced growth across Classes VI–XII. Specific club rosters and calendars are marked for administrative confirmation."
          />
          <Button to="/student-life" variant="outline" size="sm">
            <span>Explore Student Life</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {studentLifeTiles.map((tile, idx) => {
            const Icon = tile.icon;
            return (
              <Reveal key={tile.title} delay={idx * 0.04}>
                <Link
                  to={tile.to}
                  className="group h-full block bg-bg-soft border border-border-subtle rounded-[6px] p-5 hover:bg-white hover:border-navy-primary/35 hover:shadow-[0_10px_24px_-8px_rgba(20,44,78,0.12)] transition-all"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-10 h-10 rounded-[6px] bg-white border border-border-subtle text-navy-primary group-hover:bg-navy-primary group-hover:text-gold transition-colors flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <ArrowRight
                      className="w-4 h-4 text-text-secondary group-hover:text-navy-primary group-hover:translate-x-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-serif font-semibold text-navy-primary">
                    {tile.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-text-secondary leading-relaxed">
                    {tile.desc}
                  </p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
