import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { achievementsData } from '../../data/achievements';
import { Achievement } from '../../types';
import { AchievementCard } from '../features/AchievementCard';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { PlaceholderBadge } from '../ui/PlaceholderBadge';
import { PlaceholderImage } from '../ui/PlaceholderImage';
import { SectionHeading } from '../ui/SectionHeading';

export function AchievementsPreview() {
  const [selected, setSelected] = useState<Achievement | null>(null);
  const featured = achievementsData.slice(0, 4);

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Draft Stories & Milestones"
            title="Student Achievements & Initiatives"
            subtitle="Publicly referenced school updates shown strictly as draft stories pending verification of dates, categories, and official records."
          />
          <Button to="/achievements" variant="outline" size="sm">
            <span>View All Achievements</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((item) => (
            <AchievementCard
              key={item.id}
              achievement={item}
              onSelect={setSelected}
            />
          ))}
        </div>
      </div>

      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? 'Achievement Details'}
      >
        {selected && (
          <div className="space-y-4">
            <PlaceholderImage
              src={selected.imagePath}
              alt={selected.title}
              caption={selected.imageCaption}
              aspectRatio="16/9"
              variant="light"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-navy-secondary">
                {selected.category} · {selected.dateLabel}
              </span>
              <PlaceholderBadge status={selected.status} />
            </div>
            <p className="text-sm font-medium text-navy-primary">{selected.summary}</p>
            <div className="space-y-2 text-sm text-text-secondary leading-relaxed">
              {selected.details.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
