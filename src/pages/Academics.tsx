import { Calendar, Download, FileX } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { Card } from '../components/ui/Card';
import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { SectionHeading } from '../components/ui/SectionHeading';
import {
  academicCalendarData,
  academicResourcesData,
  academicStagesData,
  academicStreamsData,
  teachingMethodologyPoints,
} from '../data/academics';
import { Seo } from '../lib/seo';

export default function Academics() {
  return (
    <>
      <Seo
        title="Academics"
        description="Academic stages (Classes VI–XII), curriculum structure, teaching methodology, examination system, academic calendar, and resources at Dr. B. R. Ambedkar CM SHRI School, Janakpuri."
      />

      <PageHero
        eyebrow="Academics"
        title="Curriculum & Academic Stages (Classes VI–XII)"
        subtitle="Co-educational Senior Secondary education under the Directorate of Education, Government of NCT of Delhi."
        breadcrumbs={[{ label: 'Academics' }]}
      />

      {/* Stages */}
      <section id="stages" className="py-16 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            eyebrow="Classes Offered: VI–XII"
            title="Academic Stages"
            subtitle="Structured progression from Middle Stage foundations to Senior Secondary readiness."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {academicStagesData.map((stage, idx) => (
              <Card key={stage.id} className="p-6 space-y-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                  0{idx + 1}. {stage.classes}
                </span>
                <h3 className="text-xl font-serif font-semibold text-navy-primary">
                  {stage.name}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {stage.summary}
                </p>
                <ul className="space-y-2 pt-3 border-t border-border-subtle text-sm text-text-primary">
                  {stage.focusAreas.map((area) => (
                    <li key={area} className="flex items-start gap-2">
                      <span className="text-gold font-bold" aria-hidden="true">·</span>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum & Streams Placeholder */}
      <section id="curriculum" className="py-16 bg-bg-soft border-y border-border-subtle">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Curriculum & Subjects"
              title="Subject Pathways & Electives"
              subtitle="Exact subject matrices and Senior Secondary stream availability are held as placeholders until verified by the school administration."
            />
            <PlaceholderBadge status="placeholder" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {academicStreamsData.map((stream) => (
              <Card key={stream.id} className="p-6 space-y-3">
                <PlaceholderBadge status={stream.status} />
                <h3 className="text-lg font-serif font-semibold text-navy-primary">
                  {stream.name}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {stream.subjectsPlaceholder}
                </p>
              </Card>
            ))}
          </div>

          {/* Teaching Methodology */}
          <div className="pt-4 space-y-6">
            <h3 className="text-2xl font-serif font-semibold text-navy-primary">
              Teaching Methodology
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {teachingMethodologyPoints.map((pt) => (
                <Card key={pt.title} className="p-6 space-y-2.5 bg-white">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-base font-serif font-semibold text-navy-primary">
                      {pt.title}
                    </h4>
                  </div>
                  <p className="text-sm text-text-secondary leading-relaxed">{pt.detail}</p>
                  <PlaceholderBadge status={pt.status} />
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Examination System & Results Placeholder */}
      <section id="examinations" className="py-16 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6 space-y-3 bg-bg-soft">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-serif font-semibold text-navy-primary">
                Examination &amp; Assessment System
              </h3>
              <PlaceholderBadge status="placeholder" />
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              Assessment structure, periodic evaluation weightage, practical schedules, and promotion norms follow Directorate of Education and applicable board guidelines. Official assessment circulars will be published in the Notices archive.
            </p>
          </Card>

          <Card className="p-6 space-y-3 bg-bg-soft">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-serif font-semibold text-navy-primary">
                Academic Results &amp; Outcomes
              </h3>
              <PlaceholderBadge status="placeholder" />
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              No pass percentages, topper counts, or unverified board result statistics are fabricated on this website. Verified academic result summaries will be added upon official confirmation.
            </p>
          </Card>
        </div>
      </section>

      {/* Academic Calendar Table */}
      <section id="calendar" className="py-16 bg-bg-soft border-y border-border-subtle">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Session Schedule"
              title="Academic Calendar (Placeholder)"
              subtitle="Tentative structure awaiting official Directorate of Education and school session dates."
            />
            <PlaceholderBadge status="placeholder" />
          </div>

          <div className="overflow-x-auto border border-border-subtle rounded-[6px] bg-white">
            <table className="w-full text-left border-collapse min-w-[540px]">
              <thead>
                <tr className="bg-bg-soft border-b border-border-subtle text-xs font-semibold text-navy-primary uppercase tracking-wider">
                  <th className="py-3 px-4">Term</th>
                  <th className="py-3 px-4">Academic Activity</th>
                  <th className="py-3 px-4">Schedule Window</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle text-sm">
                {academicCalendarData.map((row) => (
                  <tr key={row.id}>
                    <td className="py-3.5 px-4 font-medium text-navy-primary">{row.term}</td>
                    <td className="py-3.5 px-4 text-text-primary">{row.activity}</td>
                    <td className="py-3.5 px-4 text-text-secondary inline-flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                      <span>{row.tentativeWindow}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Academic Resources */}
      <section id="resources" className="py-16 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeading
            eyebrow="Downloads"
            title="Academic Resources"
            subtitle="Download links will become active once verified PDFs are uploaded by the school administration."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {academicResourcesData.map((res) => (
              <Card key={res.id} className="p-6 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <PlaceholderBadge status={res.status} />
                  <h3 className="text-base font-serif font-semibold text-navy-primary">
                    {res.title}
                  </h3>
                  <p className="text-sm text-text-secondary">{res.description}</p>
                </div>
                {res.fileUrl ? (
                  <a
                    href={res.fileUrl}
                    download
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-primary hover:text-gold"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    title="Resource PDF pending upload"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[4px] border border-border-subtle bg-bg-soft text-xs text-text-secondary cursor-not-allowed self-start"
                  >
                    <FileX className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pending Upload</span>
                  </button>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
