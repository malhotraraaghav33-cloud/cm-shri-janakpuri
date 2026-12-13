import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { NoticeCard } from '../components/features/NoticeCard';
import { PageHero } from '../components/layout/PageHero';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { Input, Select } from '../components/ui/FormControls';
import { Skeleton } from '../components/ui/Skeleton';
import { Tabs } from '../components/ui/Tabs';
import { Seo } from '../lib/seo';
import { getNotices } from '../services/api';
import { Notice, NoticeCategory } from '../types';

type CatFilter = 'All' | NoticeCategory;

const categories: CatFilter[] = [
  'All',
  'General',
  'Admissions',
  'Examinations',
  'Holidays',
  'Events',
  'Academic Updates',
];

const PAGE_SIZE = 4;

export default function NewsNotices() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<CatFilter>('All');
  const [yearFilter, setYearFilter] = useState<string>('All');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    let active = true;
    getNotices()
      .then((data) => {
        if (active) setNotices(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const availableYears = useMemo(() => {
    const years = Array.from(new Set(notices.map((n) => n.year))).sort((a, b) => b - a);
    return ['All', ...years.map(String)];
  }, [notices]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return notices
      .filter((n) => {
        const catOk = category === 'All' || n.category === category;
        const yearOk = yearFilter === 'All' || String(n.year) === yearFilter;
        const searchOk =
          !q ||
          n.title.toLowerCase().includes(q) ||
          n.summary.toLowerCase().includes(q) ||
          n.category.toLowerCase().includes(q);
        return catOk && yearOk && searchOk;
      })
      .sort((a, b) => {
        const diff = Date.parse(b.date) - Date.parse(a.date);
        return sortOrder === 'newest' ? diff : -diff;
      });
  }, [notices, search, category, yearFilter, sortOrder]);

  const visibleNotices = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const resetFilters = () => {
    setSearch('');
    setCategory('All');
    setYearFilter('All');
    setSortOrder('newest');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <>
      <Seo
        title="News & Notices"
        description="Searchable notices, circulars, examination updates, holiday declarations, and academic announcements for Dr. B. R. Ambedkar CM SHRI School, Janakpuri."
      />

      <PageHero
        eyebrow="Circulars & Announcements"
        title="News & Notice Archive"
        subtitle="Filter by category, search keywords, sort by date, and access circular attachments once uploaded by the school office."
        breadcrumbs={[{ label: 'News & Notices' }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Controls */}
          <div className="bg-bg-soft border border-border-subtle rounded-[8px] p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-6 relative">
                <Search
                  className="w-4 h-4 text-text-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <Input
                  type="search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  aria-label="Search notices"
                  placeholder="Search circulars by title, keyword, or category..."
                  className="pl-10"
                />
              </div>

              <div className="md:col-span-3">
                <Select
                  aria-label="Filter by year"
                  value={yearFilter}
                  onChange={(e) => {
                    setYearFilter(e.target.value);
                    setVisibleCount(PAGE_SIZE);
                  }}
                >
                  {availableYears.map((y) => (
                    <option key={y} value={y}>
                      {y === 'All' ? 'All Years' : `Year ${y}`}
                    </option>
                  ))}
                </Select>
              </div>

              <div className="md:col-span-3">
                <Select
                  aria-label="Sort notices by date"
                  value={sortOrder}
                  onChange={(e) =>
                    setSortOrder(e.target.value as 'newest' | 'oldest')
                  }
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                </Select>
              </div>
            </div>

            <Tabs
              value={category}
              onChange={(val) => {
                setCategory(val);
                setVisibleCount(PAGE_SIZE);
              }}
              ariaLabel="Filter notices by category"
              options={categories.map((cat) => ({ value: cat, label: cat }))}
            />
          </div>

          {/* Results */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-52 w-full" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <EmptyState
              title="No notices found"
              description="No circulars matched your current search term, year, or category filter."
              actionLabel="Reset Filters"
              onAction={resetFilters}
            />
          ) : (
            <>
              <p className="text-xs text-text-secondary tabular-nums">
                Showing {visibleNotices.length} of {filtered.length} notice
                {filtered.length === 1 ? '' : 's'}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {visibleNotices.map((notice) => (
                  <NoticeCard key={notice.id} notice={notice} />
                ))}
              </div>

              {hasMore && (
                <div className="pt-4 text-center">
                  <Button
                    variant="outline"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  >
                    Load More Notices
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
