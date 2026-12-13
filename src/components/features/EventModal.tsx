import { Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SchoolEvent } from '../../types';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { PlaceholderBadge } from '../ui/PlaceholderBadge';
import { PlaceholderImage } from '../ui/PlaceholderImage';

interface EventModalProps {
  event: SchoolEvent | null;
  onClose: () => void;
}

export function EventModal({ event, onClose }: EventModalProps) {
  return (
    <Modal
      isOpen={Boolean(event)}
      onClose={onClose}
      title={event?.title ?? 'Event Details'}
      maxWidth="2xl"
    >
      {event && (
        <div className="space-y-5">
          <PlaceholderImage
            src={event.imagePath}
            alt={event.title}
            caption={event.imageCaption}
            aspectRatio="16/9"
            variant="light"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3 text-xs text-text-secondary">
              <span className="font-semibold text-navy-primary">{event.category}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                {event.dateLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                {event.location}
              </span>
            </div>
            <PlaceholderBadge
              status={event.status}
              customLabel="Sample event – placeholder"
            />
          </div>

          <div className="space-y-3 text-sm text-text-primary leading-relaxed">
            <p className="font-medium text-navy-primary">{event.summary}</p>
            {event.description.map((paragraph, idx) => (
              <p key={idx} className="text-text-secondary">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
            <Link
              to={`/events/${event.id}`}
              onClick={onClose}
              className="text-xs font-semibold text-navy-primary hover:text-gold underline"
            >
              Open dedicated event page
            </Link>
            <Button variant="primary" size="sm" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
