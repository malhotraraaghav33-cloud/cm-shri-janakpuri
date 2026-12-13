import { ArrowRight, Building2, CheckCircle2, Compass, ShieldCheck } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { PlaceholderImage } from '../components/ui/PlaceholderImage';
import { SectionHeading } from '../components/ui/SectionHeading';
import { principalMessage } from '../data/principal';
import { siteConfig } from '../data/siteConfig';
import { Seo } from '../lib/seo';

const coreValuesPlaceholder = [
  {
    title: 'Constitutional & Ethical Values',
    desc: 'Placeholder: Encouraging mutual respect, inclusivity, and civic responsibility inspired by Dr. B. R. Ambedkar.',
  },
  {
    title: 'Scientific Temper & Inquiry',
    desc: 'Placeholder: Nurturing questioning minds through laboratory experimentation, logic, and evidence-based reasoning.',
  },
  {
    title: 'Holistic Public Education',
    desc: 'Placeholder: Supporting academic rigour alongside athletics, cultural expression, and community stewardship.',
  },
];

export default function About() {
  return (
    <>
      <Seo
        title="About Us"
        description="Institutional identity, Vision & Mission, Principal's Message, School Management, and verified school codes for Dr. B. R. Ambedkar CM SHRI School, DESU Colony, Janakpuri."
      />

      <PageHero
        eyebrow="About Our School"
        title="Dr. B. R. Ambedkar CM SHRI School"
        subtitle="DESU Colony, Janakpuri, New Delhi – 110058 · Co-educational Delhi Government Senior Secondary School (Classes VI–XII)."
        breadcrumbs={[{ label: 'About Us' }]}
      />

      {/* Introduction & Verified Identity */}
      <section id="introduction" className="py-16 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <SectionHeading
              eyebrow="School Introduction"
              title="Public Senior Secondary Education in Janakpuri"
            />
            <p className="text-text-secondary leading-relaxed max-w-[65ch]">
              <strong className="text-navy-primary">{siteConfig.officialName}</strong> (short name:{' '}
              {siteConfig.shortName}) is a Delhi Government school functioning under the{' '}
              {siteConfig.department}. Serving co-educational learners across Classes VI to XII, the campus is situated at DESU Colony, Janakpuri, New Delhi – 110058.
            </p>
            <p className="text-text-secondary leading-relaxed max-w-[65ch]">
              This portal is dedicated solely to the DESU Colony, Janakpuri campus (School ID: {siteConfig.schoolId}, UDISE Code: {siteConfig.udiseCode}) and maintains strict separation from other CM SHRI institutions across Delhi.
            </p>

            {/* History Placeholder */}
            <Card className="p-6 bg-bg-soft space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-serif font-semibold text-navy-primary">
                  Institutional History
                </h3>
                <PlaceholderBadge status="placeholder" />
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">
                Establishment year, founding milestones, and historical timeline of the DESU Colony, Janakpuri campus are intentionally omitted until verified archival records are supplied by the school administration.
              </p>
            </Card>
          </div>

          {/* Verified Identity Table */}
          <div className="lg:col-span-5">
            <Card className="p-6 space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-border-subtle">
                <ShieldCheck className="w-5 h-5 text-gold" aria-hidden="true" />
                <h3 className="text-lg font-serif font-semibold text-navy-primary">
                  Verified School Identity
                </h3>
              </div>
              <dl className="divide-y divide-border-subtle text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-text-secondary">Official Name</dt>
                  <dd className="font-medium text-navy-primary text-right">{siteConfig.officialName}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-text-secondary">Campus Location</dt>
                  <dd className="font-medium text-navy-primary text-right">DESU Colony, Janakpuri, New Delhi – 110058</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-text-secondary">Governing Body</dt>
                  <dd className="font-medium text-navy-primary text-right">Directorate of Education, GNCTD</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-text-secondary">Classes &amp; Stream Level</dt>
                  <dd className="font-medium text-navy-primary text-right">Classes VI–XII · Senior Secondary</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-text-secondary">Category</dt>
                  <dd className="font-medium text-navy-primary text-right">Co-educational</dd>
                </div>
                <div className="py-3 flex justify-between gap-4 tabular-nums">
                  <dt className="text-text-secondary">School ID</dt>
                  <dd className="font-semibold text-navy-primary text-right">{siteConfig.schoolId}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4 tabular-nums">
                  <dt className="text-text-secondary">UDISE Code</dt>
                  <dd className="font-semibold text-navy-primary text-right">{siteConfig.udiseCode}</dd>
                </div>
              </dl>
            </Card>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Core Values */}
      <section id="vision-mission" className="py-16 bg-bg-soft border-y border-border-subtle">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Purpose & Ethos"
              title="Vision, Mission & Core Values"
              subtitle="Draft statements editable from the data files until official school-approved statements are confirmed."
            />
            <PlaceholderBadge status="placeholder" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 space-y-3">
              <div className="flex items-center gap-2 text-navy-primary">
                <Compass className="w-5 h-5 text-gold" aria-hidden="true" />
                <h3 className="text-xl font-serif font-semibold">Vision (Draft Placeholder)</h3>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">
                To foster a welcoming public senior secondary learning community where every student develops academic confidence, scientific curiosity, and principled civic character.
              </p>
            </Card>

            <Card className="p-6 space-y-3">
              <div className="flex items-center gap-2 text-navy-primary">
                <CheckCircle2 className="w-5 h-5 text-gold" aria-hidden="true" />
                <h3 className="text-xl font-serif font-semibold">Mission (Draft Placeholder)</h3>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">
                To deliver structured teaching across Classes VI–XII supported by technology-enabled inquiry, co-curricular engagement, and inclusive mentorship under Directorate of Education norms.
              </p>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {coreValuesPlaceholder.map((val) => (
              <Card key={val.title} className="p-6 space-y-2 bg-white">
                <h4 className="text-base font-serif font-semibold text-navy-primary">
                  {val.title}
                </h4>
                <p className="text-sm text-text-secondary leading-relaxed">{val.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Principal's Full Message */}
      <section id="principal-message" className="py-16 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-4">
            <PlaceholderImage
              src={principalMessage.imagePath}
              alt={principalMessage.name}
              caption={principalMessage.imageCaption}
              aspectRatio="3/4"
              variant="warm"
            />
            <div className="border border-border-subtle rounded-[6px] p-4 bg-bg-soft space-y-1">
              <p className="font-serif font-semibold text-navy-primary">
                {principalMessage.name}
              </p>
              <p className="text-xs text-text-secondary">
                {principalMessage.designation} · {siteConfig.shortName}
              </p>
              <div className="pt-1">
                <PlaceholderBadge status={principalMessage.status} />
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <SectionHeading
              eyebrow="From the Principal's Desk"
              title="Principal's Message"
            />
            <div className="space-y-4 text-text-primary leading-relaxed max-w-[68ch]">
              {principalMessage.fullMessage.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? 'font-serif font-medium text-lg text-navy-primary' : 'text-text-secondary'}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* School Management & Affiliation Placeholders */}
      <section id="management" className="py-16 bg-bg-soft border-t border-border-subtle">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-gold" aria-hidden="true" />
                <h3 className="text-xl font-serif font-semibold text-navy-primary">
                  School Management &amp; SMC
                </h3>
              </div>
              <PlaceholderBadge status="placeholder" />
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              The school operates under the Directorate of Education, Government of NCT of Delhi. The verified roster of the School Management Committee (SMC), Head of School, and administrative coordinators will be published here once confirmed.
            </p>
          </Card>

          <Card className="p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-serif font-semibold text-navy-primary">
                Affiliation &amp; Recognition
              </h3>
              <PlaceholderBadge status="placeholder" />
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              No unverified board affiliation number or third-party accreditation is claimed on this page. Verified recognition orders and board affiliation certificates will be linked via Mandatory Public Disclosure once uploaded.
            </p>
            <div>
              <Button to="/mandatory-disclosure" variant="outline" size="sm">
                <span>View Mandatory Public Disclosure</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
