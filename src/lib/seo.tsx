import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

interface SeoProps {
  title: string;
  description: string;
  path?: string;
}

export function Seo({ title, description }: SeoProps) {
  useEffect(() => {
    const fullTitle = title.includes(siteConfig.shortName)
      ? title
      : `${title} | ${siteConfig.officialName}, Janakpuri`;

    document.title = fullTitle;

    const updateMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) {
        el.setAttribute('content', content);
      }
    };

    updateMeta('meta[name="description"]', description);
    updateMeta('meta[property="og:title"]', fullTitle);
    updateMeta('meta[property="og:description"]', description);
  }, [title, description]);

  return null;
}
