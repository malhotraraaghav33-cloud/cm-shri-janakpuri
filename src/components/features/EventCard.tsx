import { Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SchoolEvent } from '../../types';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { PlaceholderBadge } from '../ui/PlaceholderBadge';
import { PlaceholderImage } from '../ui/PlaceholderImage';

interface EventCardProps {
  event: SchoolEvent;
  onSelect: (event: SchoolEvent) => void;
}

export function EventCard({ event, onSelect }: EventCardProps) {
  return (
    <Card hoverable className="overflow-hidden flex flex-col group">
      <div className="relative">
        <PlaceholderImage
          src={event.imagePath}
          alt={event.title}
          caption={event.imageCaption}
          aspectRatio="16/9"
          variant="light"
          className="rounded-none border-0 border-b border-border-subtle"
        />
        <div className="absolute top-3 left-3 bg-navy-primary text-white rounded-[4px] px-2.5 py-1.5 text-center border border-gold/50 shadow-sm tabular-nums">
          <span className="block text-[10px] font-semibold uppercase tracking-wider text-gold">
            {event.monthShort}
          </span>
          <span className="block text-sm font-bold leading-none mt-0.5">
            {event.dayNumber}
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-navy-secondary">
              {event.category}
            </span>
            <PlaceholderBadge
              status={event.status}
              customLabel="Sample event – placeholder"
            />
          </div>

          <h3 className="text-lg font-serif font-semibold text-navy-primary leading-snug">
            {event.title}
          </h3>

          <p className="text-sm text-text-secondary leading-relaxed">
            {event.summary}
          </p>

          <div className="pt-1 space-y-1 text-xs text-text-secondary">
            <p className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
              <span>{event.dateLabel}</span>
            </p>
            <p className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
              <span>{event.location}</span>
            </p>
          </div>
        </div>

        <div className="pt-3 border-t border-border-subtle flex items-center justify-between gap-3">
          <Button variant="outline" size="sm" onClick={() => onSelect(event)}>
            View Details
          </Button>
          <Link
            to={`/events/${event.id}`}
            className="text-xs font-medium text-text-secondary hover:text-navy-primary underline-offset-4 hover:underline"
          >
            Event Page
          </Link>
        </div>
      </div>
    </Card>
  );
}
