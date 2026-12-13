import { ArrowRight, BookOpen, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  academicResourcesData,
  academicStagesData,
  teachingMethodologyPoints,
} from '../../data/academics';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { PlaceholderBadge } from '../ui/PlaceholderBadge';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function AcademicsPreview() {
  return (
    <section className="py-16 sm:py-20 bg-bg-warm/60 border-y border-border-subtle">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Academic Excellence"
            title="Structured Learning Across Classes VI–XII"
            subtitle="Three progressive academic stages supporting foundational literacy, secondary board readiness, and senior secondary preparation."
          />
          <Button to="/academics" variant="primary" size="sm">
            <span>Explore Academics</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>

        {/* Three Stage Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {academicStagesData.map((stage, idx) => (
            <Reveal key={stage.id} delay={idx * 0.05}>
              <Card hoverable className="p-6 h-full flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-text-secondary">
                    <span className="font-semibold text-gold uppercase tracking-wider">
                      0{idx + 1}. {stage.classes}
                    </span>
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-navy-primary">
                    {stage.name}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {stage.summary}
                  </p>
                  <ul className="space-y-2 pt-2 border-t border-border-subtle text-xs text-text-primary">
                    {stage.focusAreas.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="text-gold font-bold" aria-hidden="true">
                          ·
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  to="/academics#stages"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-primary hover:text-gold transition-colors"
                >
                  <span>Stage details</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </Card>
            </Reveal>
          ))}
        </div>

        {/* Streams Placeholder + Methodology + Resources */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Card className="lg:col-span-5 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-serif font-semibold text-navy-primary">
                Senior Secondary Streams &amp; Subjects
              </h3>
              <PlaceholderBadge status="placeholder" customLabel="Streams & subjects – to be confirmed" />
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              Verified stream options (Science, Commerce, Humanities) and exact Class XI–XII subject combinations will be published here once formally confirmed by the school administration.
            </p>
            <div className="pt-2">
              <Link
                to="/academics#curriculum"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-primary hover:text-gold"
              >
                <BookOpen className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                <span>View Curriculum Placeholder</span>
              </Link>
            </div>
          </Card>

          <Card className="lg:col-span-4 p-6 space-y-3">
            <h3 className="text-lg font-serif font-semibold text-navy-primary">
              Learning Methodology
            </h3>
            <ul className="space-y-2.5 text-sm text-text-secondary">
              {teachingMethodologyPoints.map((item) => (
                <li key={item.title} className="pb-2 border-b border-border-subtle last:border-b-0 last:pb-0">
                  <span className="block font-medium text-navy-primary text-xs">
                    {item.title}
                  </span>
                  <span className="text-xs leading-relaxed">{item.detail}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="lg:col-span-3 p-6 space-y-3">
            <h3 className="text-lg font-serif font-semibold text-navy-primary">
              Academic Resources
            </h3>
            <ul className="space-y-2.5">
              {academicResourcesData.map((res) => (
                <li key={res.id}>
                  <Link
                    to="/academics#resources"
                    className="flex items-start gap-2 text-xs text-navy-primary hover:text-gold transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{res.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
}
