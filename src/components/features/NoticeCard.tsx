import { ArrowRight, Download, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatDisplayDate } from '../../lib/utils';
import { Notice } from '../../types';
import { Card } from '../ui/Card';
import { PlaceholderBadge } from '../ui/PlaceholderBadge';

interface NoticeCardProps {
  notice: Notice;
  compact?: boolean;
}

export function NoticeCard({ notice, compact = false }: NoticeCardProps) {
  return (
    <Card hoverable className="p-5 flex flex-col justify-between gap-4">
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-text-secondary tabular-nums">
            <span className="font-semibold text-navy-primary">{notice.category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={notice.date}>{formatDisplayDate(notice.date)}</time>
          </div>
          <PlaceholderBadge status={notice.status} />
        </div>

        <h3 className="text-base sm:text-lg font-serif font-semibold text-navy-primary leading-snug">
          <Link to={`/notices/${notice.id}`} className="hover:text-gold transition-colors">
            {notice.title}
          </Link>
        </h3>

        {!compact && (
          <p className="text-sm text-text-secondary leading-relaxed max-w-[68ch]">
            {notice.summary}
          </p>
        )}
      </div>

      <div className="pt-3 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
        <Link
          to={`/notices/${notice.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-primary hover:text-gold transition-colors"
        >
          <span>Read Notice</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>

        {notice.pdfUrl ? (
          <a
            href={notice.pdfUrl}
            download
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] border border-navy-primary/25 text-xs font-medium text-navy-primary hover:bg-bg-soft transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
            <span>Download PDF</span>
          </a>
        ) : (
          <span
            title="PDF document has not yet been uploaded by school administration"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] border border-border-subtle bg-bg-soft text-xs text-text-secondary cursor-not-allowed"
          >
            <FileText className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
            <span>{notice.pdfLabel ?? 'PDF pending upload'}</span>
          </span>
        )}
      </div>
    </Card>
  );
}
