import { useMemo, useState } from 'react';
import { GalleryGrid } from '../components/features/GalleryGrid';
import { PageHero } from '../components/layout/PageHero';
import { EmptyState } from '../components/ui/EmptyState';
import { Tabs } from '../components/ui/Tabs';
import { galleryData } from '../data/gallery';
import { Seo } from '../lib/seo';
import { GalleryCategory } from '../types';

type CatFilter = 'All' | GalleryCategory;
type MediaFilter = 'all' | 'image' | 'video';

const categories: CatFilter[] = [
  'All',
  'School Events',
  'Sports',
  'Cultural Activities',
  'STEM & Robotics',
  'Celebrations',
  'Classroom Activities',
  'Competitions',
];

export default function Gallery() {
  const [category, setCategory] = useState<CatFilter>('All');
  const [mediaType, setMediaType] = useState<MediaFilter>('all');

  const filtered = useMemo(() => {
    return galleryData.filter((item) => {
      const catOk = category === 'All' || item.category === category;
      const mediaOk = mediaType === 'all' || item.mediaType === mediaType;
      return catOk && mediaOk;
    });
  }, [category, mediaType]);

  return (
    <>
      <Seo
        title="Gallery"
        description="Photo and video placeholder collections across School Events, Sports, Cultural Activities, STEM & Robotics, Celebrations, and Competitions."
      />

      <PageHero
        eyebrow="Media Archive"
        title="Photo & Video Gallery"
        subtitle="Clearly labelled photography and video placeholders ready to be replaced with verified school media."
        breadcrumbs={[{ label: 'Gallery' }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <Tabs
              value={category}
              onChange={setCategory}
              ariaLabel="Filter gallery by category"
              options={categories.map((c) => ({ value: c, label: c }))}
            />

            <Tabs
              value={mediaType}
              onChange={setMediaType}
              ariaLabel="Filter gallery by media type"
              options={[
                { value: 'all', label: 'All Media' },
                { value: 'image', label: 'Photos' },
                { value: 'video', label: 'Videos' },
              ]}
            />
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              title="No media items match this filter"
              description="Reset your category or media type filters to view all gallery placeholders."
              actionLabel="Reset Filters"
              onAction={() => {
                setCategory('All');
                setMediaType('all');
              }}
            />
          ) : (
            <GalleryGrid items={filtered} />
          )}
        </div>
      </section>
    </>
  );
}
