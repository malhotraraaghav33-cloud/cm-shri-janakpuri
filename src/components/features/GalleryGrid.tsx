import { useState } from 'react';
import { Expand, Play } from 'lucide-react';
import { GalleryItem } from '../../types';
import { PlaceholderBadge } from '../ui/PlaceholderBadge';
import { PlaceholderImage } from '../ui/PlaceholderImage';
import { Lightbox } from './Lightbox';

interface GalleryGridProps {
  items: GalleryItem[];
}

export function GalleryGrid({ items }: GalleryGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, idx) => (
          <article
            key={item.id}
            className="bg-white border border-border-subtle rounded-[6px] overflow-hidden flex flex-col group"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open ${item.title} in media viewer`}
              className="relative block text-left w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-gold"
            >
              <PlaceholderImage
                src={item.imagePath}
                alt={item.title}
                caption={item.caption}
                mediaType={item.mediaType}
                aspectRatio="4/3"
                variant="light"
                className="rounded-none border-0 border-b border-border-subtle"
              />
              <span className="absolute top-3 right-3 w-8 h-8 rounded-[4px] bg-navy-primary/85 text-white inline-flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity">
                {item.mediaType === 'video' ? (
                  <Play className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                ) : (
                  <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </span>
            </button>

            <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-navy-secondary">
                  {item.category}
                  {item.mediaType === 'video' ? ' · Video Placeholder' : ''}
                </p>
                <h3 className="text-base font-serif font-semibold text-navy-primary mt-1">
                  {item.title}
                </h3>
              </div>
              <div>
                <PlaceholderBadge status={item.status} />
              </div>
            </div>
          </article>
        ))}
      </div>

      <Lightbox
        items={items}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={(idx) => setActiveIndex(idx)}
      />
    </>
  );
}
