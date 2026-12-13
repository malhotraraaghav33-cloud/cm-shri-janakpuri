import { useMemo, useState } from 'react';
import { LayoutGrid, ListOrdered } from 'lucide-react';
import { AchievementCard } from '../components/features/AchievementCard';
import { PageHero } from '../components/layout/PageHero';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { Modal } from '../components/ui/Modal';
import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { PlaceholderImage } from '../components/ui/PlaceholderImage';
import { Tabs } from '../components/ui/Tabs';
import { achievementsData } from '../data/achievements';
import { Seo } from '../lib/seo';
import { Achievement, AchievementCategory } from '../types';

type CategoryFilter = 'All' | AchievementCategory;

const categories: CategoryFilter[] = [
  'All',
  'Robotics & STEM',
  'Sports',
  'Academics',
  'Cultural',
  'Competitions',
];

export default function Achievements() {
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'timeline'>('grid');
  const [selected, setSelected] = useState<Achievement | null>(null);

  const filtered = useMemo(() => {
    if (category === 'All') return achievementsData;
    return achievementsData.filter((a) => a.category === category);
  }, [category]);

  return (
    <>
      <Seo
        title="Achievements"
        description="Draft stories and placeholder achievement records including STEM laboratory, robotics participation, Footprint International Film Festival quiz, and technology-based learning."
      />

      <PageHero
        eyebrow="Recognitions & Initiatives"
        title="Achievements & Draft Milestones"
        subtitle="Publicly referenced school updates presented strictly as draft stories pending verification of dates, ranks, and official records."
        breadcrumbs={[{ label: 'Achievements' }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <Tabs
              value={category}
              onChange={setCategory}
              ariaLabel="Filter achievements by category"
              options={categories.map((c) => ({
                value: c,
                label: c,
              }))}
            />

            <div className="inline-flex items-center gap-1 p-1 bg-bg-soft border border-border-subtle rounded-[6px] self-start">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-[4px] cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-navy-primary text-white'
                    : 'text-text-secondary hover:text-navy-primary'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Grid View</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('timeline')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-[4px] cursor-pointer ${
                  viewMode === 'timeline'
                    ? 'bg-navy-primary text-white'
                    : 'text-text-secondary hover:text-navy-primary'
                }`}
              >
                <ListOrdered className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Timeline View</span>
              </button>
            </div>
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              title="No achievements in this category"
              description="Try switching back to All categories to view draft stories and placeholders."
              actionLabel="Show All"
              onAction={() => setCategory('All')}
            />
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item) => (
                <AchievementCard
                  key={item.id}
                  achievement={item}
                  onSelect={setSelected}
                />
              ))}
            </div>
          ) : (
            <div className="relative pl-6 sm:pl-8 space-y-6 before:content-[''] before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-[1.5px] before:bg-border-subtle">
              {filtered.map((item) => (
                <div key={item.id} className="relative">
                  <span
                    className="absolute -left-[22px] sm:-left-[30px] top-6 w-3 h-3 rounded-full bg-gold border-2 border-white ring-1 ring-navy-primary/20"
                    aria-hidden="true"
                  />
                  <Card className="p-6 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-navy-secondary">
                        {item.category} · {item.dateLabel}
                      </span>
                      <PlaceholderBadge status={item.status} />
                    </div>
                    <h3 className="text-xl font-serif font-semibold text-navy-primary">
                      {item.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {item.summary}
                    </p>
                    <div>
                      <Button variant="outline" size="sm" onClick={() => setSelected(item)}>
                        Read Details
                      </Button>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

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
              {selected.details.map((d, i) => (
                <p key={i}>{d}</p>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
