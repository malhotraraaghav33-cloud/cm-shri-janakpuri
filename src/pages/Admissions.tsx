import { FileText, Info } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { Accordion } from '../components/ui/Accordion';
import { Card } from '../components/ui/Card';
import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { SectionHeading } from '../components/ui/SectionHeading';
import { admissionsData } from '../data/admissions';
import { faqsData } from '../data/faqs';
import { Seo } from '../lib/seo';

export default function Admissions() {
  const faqItems = faqsData.map((faq) => ({
    id: faq.id,
    title: faq.question,
    subtitle: faq.category,
    content: (
      <div className="space-y-2">
        <p className="text-text-secondary leading-relaxed">{faq.answer}</p>
        {faq.status !== 'verified' && <PlaceholderBadge status={faq.status} />}
      </div>
    ),
  }));

  return (
    <>
      <Seo
        title="Admissions"
        description="Official Directorate of Education admissions overview, fee notification reference, and FAQs for Dr. B. R. Ambedkar CM SHRI School, Janakpuri (Classes VI–XII)."
      />

      <PageHero
        eyebrow="Admissions"
        title="Admissions Overview & Official Notifications"
        subtitle="All admissions for Classes VI–XII are governed directly by official circulars of the Directorate of Education, Government of NCT of Delhi."
        breadcrumbs={[{ label: 'Admissions' }]}
      />

      {/* Overview */}
      <section id="overview" className="py-16 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <SectionHeading
                eyebrow="Overview"
                title="Directorate of Education Admission Framework"
              />
              <p className="text-text-secondary leading-relaxed max-w-[65ch]">
                {admissionsData.overview.summary}
              </p>
              <div className="rounded-[6px] border border-gold/45 bg-bg-warm p-4 flex items-start gap-3">
                <Info className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm text-navy-primary leading-relaxed">
                  {admissionsData.overview.note}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <Card className="p-6 bg-bg-soft space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-serif font-semibold text-navy-primary">
                    Fee Structure Information
                  </h3>
                  <PlaceholderBadge status="placeholder" />
                </div>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {admissionsData.feeInformation}
                </p>
              </Card>

              <Card className="p-6 bg-white space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-serif font-semibold text-navy-primary">
                    Eligibility &amp; Age Criteria
                  </h3>
                  <PlaceholderBadge status="placeholder" />
                </div>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {admissionsData.eligibilityNote}
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Downloads & FAQs */}
      <section id="faqs" className="py-16 bg-bg-soft border-t border-border-subtle">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Circulars & Forms"
              title="Downloadable Forms (Placeholder)"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {admissionsData.downloadableForms.map((item) => (
                <Card key={item.id} className="p-5 flex items-center justify-between gap-4 bg-white">
                  <div>
                    <h3 className="text-base font-serif font-semibold text-navy-primary">
                      {item.title}
                    </h3>
                    <p className="text-xs text-text-secondary mt-0.5">{item.note}</p>
                  </div>
                  <button
                    type="button"
                    disabled
                    title="Official form pending upload by school administration"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[4px] border border-border-subtle bg-bg-soft text-xs text-text-secondary cursor-not-allowed shrink-0"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pending</span>
                  </button>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Admissions & School FAQs"
            />
            <Accordion items={faqItems} />
          </div>
        </div>
      </section>
    </>
  );
}
