import { PageHero } from '../components/layout/PageHero';
import { Card } from '../components/ui/Card';
import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { siteConfig } from '../data/siteConfig';
import { Seo } from '../lib/seo';

export default function Privacy() {
  return (
    <>
      <Seo
        title="Privacy Policy"
        description="Draft website privacy policy for Dr. B. R. Ambedkar CM SHRI School, DESU Colony, Janakpuri."
      />

      <PageHero
        eyebrow="Legal & Governance"
        title="Privacy Policy"
        subtitle="Draft privacy statement prepared for review and approval by the school administration."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <PlaceholderBadge
            status="placeholder"
            customLabel="Draft document – for review by school administration"
          />

          <Card className="p-6 sm:p-8 space-y-5 text-sm sm:text-base text-text-secondary leading-relaxed">
            <h2 className="text-xl font-serif font-semibold text-navy-primary">
              1. Information Overview
            </h2>
            <p>
              This portal for <strong className="text-navy-primary">{siteConfig.officialName}</strong> (DESU Colony, Janakpuri, New Delhi – 110058) is currently operating as a static frontend preview. In demo mode, forms validate entries locally in your browser and do not transmit personal information to a remote database.
            </p>

            <h2 className="text-xl font-serif font-semibold text-navy-primary">
              2. Future Enquiry Submissions
            </h2>
            <p>
              Once live backend services are enabled by the school administration, details submitted via the Contact form (such as name, mobile number, and email address) will be used strictly for responding to school-related queries in accordance with Directorate of Education norms.
            </p>

            <h2 className="text-xl font-serif font-semibold text-navy-primary">
              3. Third-Party Links
            </h2>
            <p>
              Links to official social platforms such as Instagram ({siteConfig.instagramUrl}) are governed by the respective platform’s privacy policies.
            </p>
          </Card>
        </div>
      </section>
    </>
  );
}
