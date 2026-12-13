import { PageHero } from '../components/layout/PageHero';
import { Card } from '../components/ui/Card';
import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { siteConfig } from '../data/siteConfig';
import { Seo } from '../lib/seo';

export default function Accessibility() {
  return (
    <>
      <Seo
        title="Accessibility Statement"
        description="Accessibility commitment and navigation features for Dr. B. R. Ambedkar CM SHRI School, Janakpuri website."
      />

      <PageHero
        eyebrow="Inclusive Access"
        title="Accessibility Statement"
        subtitle="Draft accessibility commitment prepared for review by the school administration."
        breadcrumbs={[{ label: 'Accessibility Statement' }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <PlaceholderBadge
            status="placeholder"
            customLabel="Draft document – for review by school administration"
          />

          <Card className="p-6 sm:p-8 space-y-5 text-sm sm:text-base text-text-secondary leading-relaxed">
            <h2 className="text-xl font-serif font-semibold text-navy-primary">
              1. Commitment to Accessibility
            </h2>
            <p>
              {siteConfig.officialName}, DESU Colony, Janakpuri is committed to ensuring digital accessibility for students, parents, guardians, and community visitors across desktop and mobile devices.
            </p>

            <h2 className="text-xl font-serif font-semibold text-navy-primary">
              2. Implemented Measures
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Semantic HTML landmarks, logical heading hierarchy, and skip-to-main-content navigation.</li>
              <li>Keyboard-accessible navigation menus, dropdowns, accordions, search dialog, and media lightbox with Escape key support.</li>
              <li>High-contrast typography pairs and reduced-motion support respecting user system preferences.</li>
              <li>Form labels, inline validation alerts, and minimum 44px touch targets on interactive controls.</li>
            </ul>

            <h2 className="text-xl font-serif font-semibold text-navy-primary">
              3. Feedback
            </h2>
            <p>
              Visitors experiencing barriers accessing any part of this website may reach out through the Contact Us page or visit the school office at DESU Colony, Janakpuri, New Delhi – 110058.
            </p>
          </Card>
        </div>
      </section>
    </>
  );
}
