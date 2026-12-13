import { useEffect, useState } from 'react';
import { ArrowRight, Bell, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getNotices } from '../../services/api';
import { Notice } from '../../types';

export function AnnouncementBar() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    let active = true;
    getNotices().then((items) => {
      if (active) {
        setNotices(items.slice(0, 4));
      }
    });
    return () => {
      active = false;
    };
  }, []);

  if (dismissed || notices.length === 0) return null;

  const tickerItems = [...notices, ...notices];

  return (
    <div
      role="region"
      aria-label="Latest school announcements"
      className="bg-navy-primary text-white border-b border-white/10 text-xs"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center gap-3">
        <div className="flex items-center gap-1.5 shrink-0 font-semibold text-gold">
          <Bell className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="hidden sm:inline whitespace-nowrap">Notices</span>
        </div>

        <div className="flex-1 overflow-hidden relative">
          <div className="animate-ticker flex items-center gap-8 whitespace-nowrap">
            {tickerItems.map((notice, idx) => (
              <Link
                key={`${notice.id}-${idx}`}
                to={`/notices/${notice.id}`}
                className="inline-flex items-center gap-2 text-white/90 hover:text-gold transition-colors focus-visible:outline-1 focus-visible:outline-gold"
              >
                <span className="text-gold/90 font-medium">{notice.category}</span>
                <span aria-hidden="true">·</span>
                <span>{notice.title}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/notices"
            className="hidden md:inline-flex items-center gap-1 text-gold hover:underline font-medium whitespace-nowrap"
          >
            All Notices
            <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss announcement bar"
            className="w-7 h-7 rounded-[4px] inline-flex items-center justify-center text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
