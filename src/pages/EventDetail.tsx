import { useEffect, useState } from 'react';
import { ArrowLeft, Calendar, MapPin } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { PageHero } from '../components/layout/PageHero';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { PlaceholderImage } from '../components/ui/PlaceholderImage';
import { Skeleton } from '../components/ui/Skeleton';
import { Seo } from '../lib/seo';
import { getEventById } from '../services/api';
import { SchoolEvent } from '../types';

export default function EventDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [event, setEvent] = useState<SchoolEvent | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    if (id) {
      getEventById(id)
        .then((res) => {
          if (active) setEvent(res);
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    } else {
      setLoading(false);
    }
    return () => {
      active = false;
    };
  }, [id]);

  return (
    <>
      <Seo
        title={event ? event.title : 'Event Detail'}
        description={event ? event.summary : 'School event details page.'}
      />

      <PageHero
        eyebrow={event?.category ?? 'School Event'}
        title={event?.title ?? 'Event Details'}
        subtitle={event?.dateLabel ?? 'Sample event placeholder details.'}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: event?.title ?? 'Event' },
        ]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-primary hover:text-gold"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          {loading ? (
            <Skeleton className="h-80 w-full" />
          ) : !event ? (
            <EmptyState
              title="Event not found"
              description="The requested event entry could not be found."
              actionLabel="Return to Homepage"
              onAction={() => navigate('/')}
            />
          ) : (
            <Card className="overflow-hidden">
              <PlaceholderImage
                src={event.imagePath}
                alt={event.title}
                caption={event.imageCaption}
                aspectRatio="16/9"
                variant="light"
                className="rounded-none border-0 border-b border-border-subtle"
              />
              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-4 text-xs text-text-secondary">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-gold" aria-hidden="true" />
                      {event.dateLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-gold" aria-hidden="true" />
                      {event.location}
                    </span>
                  </div>
                  <PlaceholderBadge
                    status={event.status}
                    customLabel="Sample event – placeholder"
                  />
                </div>

                <p className="text-base font-medium text-navy-primary leading-relaxed">
                  {event.summary}
                </p>

                <div className="space-y-3 text-sm sm:text-base text-text-secondary leading-relaxed">
                  {event.description.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <div className="pt-4 border-t border-border-subtle flex gap-3">
                  <Button to="/notices" variant="outline" size="sm">
                    View Official Notices
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </div>
      </section>
    </>
  );
}
