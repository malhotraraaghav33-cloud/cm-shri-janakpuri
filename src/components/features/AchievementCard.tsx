import { ArrowRight } from 'lucide-react';
import { Achievement } from '../../types';
import { Card } from '../ui/Card';
import { PlaceholderBadge } from '../ui/PlaceholderBadge';
import { PlaceholderImage } from '../ui/PlaceholderImage';

interface AchievementCardProps {
  achievement: Achievement;
  onSelect: (achievement: Achievement) => void;
}

export function AchievementCard({ achievement, onSelect }: AchievementCardProps) {
  return (
    <Card hoverable className="overflow-hidden flex flex-col group">
      <PlaceholderImage
        src={achievement.imagePath}
        alt={achievement.title}
        caption={achievement.imageCaption}
        aspectRatio="4/3"
        variant="light"
        className="rounded-none border-0 border-b border-border-subtle"
      />
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-text-secondary">
              <span className="font-semibold text-navy-primary">{achievement.category}</span>
              <span aria-hidden="true">·</span>
              <span>{achievement.dateLabel}</span>
            </div>
            <PlaceholderBadge status={achievement.status} />
          </div>

          <h3 className="text-lg font-serif font-semibold text-navy-primary leading-snug">
            {achievement.title}
          </h3>

          <p className="text-sm text-text-secondary leading-relaxed">
            {achievement.summary}
          </p>
        </div>

        <div className="pt-3 border-t border-border-subtle">
          <button
            type="button"
            onClick={() => onSelect(achievement)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-primary hover:text-gold transition-colors cursor-pointer"
          >
            <span>Read More</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </Card>
  );
}
