import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { getNotices } from '../../services/api';
import { Notice } from '../../types';
import { NoticeCard } from '../features/NoticeCard';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';
import { Skeleton } from '../ui/Skeleton';

export function NoticeBoardPreview() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getNotices()
      .then((data) => {
        if (active) setNotices(data.slice(0, 5));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="py-16 sm:py-20 bg-bg-soft border-y border-border-subtle">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Official Circulars"
            title="Latest Announcements & Notice Board"
            subtitle="Recent sample circulars across General, Admissions, Examinations, Holidays, and Academic Updates."
          />
          <Button to="/notices" variant="primary" size="sm">
            <span>View All Notices</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <Skeleton key={n} className="h-56 w-full" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notices.map((notice) => (
              <NoticeCard key={notice.id} notice={notice} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
