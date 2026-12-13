import { useState } from 'react';
import { Info } from 'lucide-react';
import { DisclosureTable } from '../components/features/DisclosureTable';
import { PageHero } from '../components/layout/PageHero';
import { Accordion } from '../components/ui/Accordion';
import { Tabs } from '../components/ui/Tabs';
import { disclosureSectionsData } from '../data/disclosure';
import { Seo } from '../lib/seo';

export default function MandatoryDisclosure() {
  const [viewMode, setViewMode] = useState<'accordion' | 'all'>('accordion');

  const accordionItems = disclosureSectionsData.map((section) => ({
    id: section.id,
    title: section.title,
    subtitle: `${section.items.length} item${section.items.length === 1 ? '' : 's'}`,
    content: <DisclosureTable section={section} />,
  }));

  return (
    <>
      <Seo
        title="Mandatory Public Disclosure"
        description="Structured statutory disclosure tables for Dr. B. R. Ambedkar CM SHRI School, DESU Colony, Janakpuri (School ID: 1618312, UDISE: 07164100350)."
      />

      <PageHero
        eyebrow="Transparency & Governance"
        title="Mandatory Public Disclosure"
        subtitle="Verified school identifiers and structured document tables. Unuploaded statutory certificates are transparently marked as Pending upload."
        breadcrumbs={[{ label: 'Mandatory Public Disclosure' }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-bg-warm border border-gold/45 rounded-[6px] p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs sm:text-sm text-navy-primary leading-relaxed">
                No certificate, affiliation number, or safety document is claimed as verified unless uploaded by the school administration. Disabled buttons indicate pending document uploads.
              </p>
            </div>

            <Tabs
              value={viewMode}
              onChange={setViewMode}
              ariaLabel="Disclosure layout view"
              options={[
                { value: 'accordion', label: 'Accordion View' },
                { value: 'all', label: 'Expand All Tables' },
              ]}
            />
          </div>

          {viewMode === 'accordion' ? (
            <Accordion
              items={accordionItems}
              allowMultiple
              defaultOpenIds={['disc-general']}
            />
          ) : (
            <div className="space-y-10">
              {disclosureSectionsData.map((section) => (
                <section
                  key={section.id}
                  className="border border-border-subtle rounded-[8px] p-5 sm:p-6 bg-white space-y-4"
                >
                  <h2 className="text-xl font-serif font-semibold text-navy-primary">
                    {section.title}
                  </h2>
                  <DisclosureTable section={section} />
                </section>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
