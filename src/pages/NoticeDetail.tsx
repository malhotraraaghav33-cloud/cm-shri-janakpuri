import { useEffect, useState } from 'react';
import { ArrowLeft, Download, FileText } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { PageHero } from '../components/layout/PageHero';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { Skeleton } from '../components/ui/Skeleton';
import { Seo } from '../lib/seo';
import { formatDisplayDate } from '../lib/utils';
import { getNoticeById } from '../services/api';
import { Notice } from '../types';

export default function NoticeDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [notice, setNotice] = useState<Notice | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    if (id) {
      getNoticeById(id)
        .then((res) => {
          if (active) setNotice(res);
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
        title={notice ? notice.title : 'Notice Detail'}
        description={notice ? notice.summary : 'Official notice detail page.'}
      />

      <PageHero
        eyebrow={notice?.category ?? 'Circular'}
        title={notice?.title ?? 'Circular Details'}
        subtitle={
          notice
            ? `Published ${formatDisplayDate(notice.date)}`
            : 'View circular text and attachment availability.'
        }
        breadcrumbs={[
          { label: 'News & Notices', to: '/notices' },
          { label: notice?.category ?? 'Circular' },
        ]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            to="/notices"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-primary hover:text-gold"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to All Notices</span>
          </Link>

          {loading ? (
            <Skeleton className="h-64 w-full" />
          ) : !notice ? (
            <EmptyState
              title="Notice not found"
              description="The requested circular could not be located."
              actionLabel="Browse Notices"
              onAction={() => navigate('/notices')}
            />
          ) : (
            <Card className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border-subtle">
                <div className="text-xs text-text-secondary tabular-nums">
                  <span className="font-semibold text-navy-primary">{notice.category}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <time dateTime={notice.date}>{formatDisplayDate(notice.date)}</time>
                </div>
                <PlaceholderBadge status={notice.status} />
              </div>

              <p className="text-base font-medium text-navy-primary leading-relaxed">
                {notice.summary}
              </p>

              <div className="space-y-4 text-sm sm:text-base text-text-secondary leading-relaxed">
                {notice.body.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="pt-5 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4">
                {notice.pdfUrl ? (
                  <a
                    href={notice.pdfUrl}
                    download
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] bg-navy-primary text-white text-sm font-medium hover:bg-navy-secondary"
                  >
                    <Download className="w-4 h-4 text-gold" aria-hidden="true" />
                    <span>Download Circular PDF</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    title="Circular PDF not yet uploaded"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] border border-border-subtle bg-bg-soft text-xs font-medium text-text-secondary cursor-not-allowed"
                  >
                    <FileText className="w-4 h-4" aria-hidden="true" />
                    <span>{notice.pdfLabel ?? 'PDF pending upload'}</span>
                  </button>
                )}

                <Button to="/notices" variant="outline" size="sm">
                  All Notices
                </Button>
              </div>
            </Card>
          )}
        </div>
      </section>
    </>
  );
}
