import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { galleryData } from '../../data/gallery';
import { GalleryCategory } from '../../types';
import { GalleryGrid } from '../features/GalleryGrid';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';
import { Tabs } from '../ui/Tabs';

type FilterValue = 'All' | GalleryCategory;

const categories: FilterValue[] = [
  'All',
  'School Events',
  'Sports',
  'Cultural Activities',
  'STEM & Robotics',
  'Celebrations',
  'Classroom Activities',
  'Competitions',
];

export function GalleryPreview() {
  const [filter, setFilter] = useState<FilterValue>('All');

  const filteredItems = useMemo(() => {
    const list =
      filter === 'All'
        ? galleryData
        : galleryData.filter((item) => item.category === filter);
    return list.slice(0, 6);
  }, [filter]);

  return (
    <section className="py-16 sm:py-20 bg-bg-soft border-y border-border-subtle">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Campus Life in Frames"
            title="Photo & Media Gallery"
            subtitle="Clearly labelled image and video placeholders awaiting verified photography from the school administration."
          />
          <Button to="/gallery" variant="primary" size="sm">
            <span>View Full Gallery</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>

        <Tabs
          value={filter}
          onChange={setFilter}
          ariaLabel="Filter gallery preview by category"
          options={categories.map((cat) => ({
            value: cat,
            label: cat,
          }))}
        />

        <GalleryGrid items={filteredItems} />
      </div>
    </section>
  );
}
