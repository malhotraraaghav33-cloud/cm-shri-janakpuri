import { Clock, ExternalLink, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { ContactForm } from '../features/ContactForm';
import { PlaceholderBadge } from '../ui/PlaceholderBadge';
import { SectionHeading } from '../ui/SectionHeading';

export function ContactSection() {
  return (
    <section className="py-16 sm:py-20 bg-bg-warm/60 border-t border-border-subtle">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Campus Location & Contact"
          subtitle="Reach the campus in DESU Colony, Janakpuri. Unconfirmed phone, email, and office hours are clearly flagged for verification."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Address, Placeholders, Map Placeholder */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-border-subtle rounded-[8px] p-6 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-navy-primary">
                    Verified School Address
                  </h3>
                  <p className="text-sm text-text-secondary mt-1 leading-relaxed">
                    {siteConfig.officialName}
                    <br />
                    {siteConfig.address.full}
                  </p>
                  <p className="text-xs text-text-secondary mt-1.5 tabular-nums">
                    School ID: {siteConfig.schoolId} · UDISE: {siteConfig.udiseCode}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-border-subtle flex items-start gap-3">
                <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-navy-primary">Phone Number</h3>
                  <p className="text-xs text-text-secondary">{siteConfig.phonePlaceholder}</p>
                  <PlaceholderBadge status="placeholder" />
                </div>
              </div>

              <div className="pt-4 border-t border-border-subtle flex items-start gap-3">
                <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-navy-primary">Official Email</h3>
                  <p className="text-xs text-text-secondary">{siteConfig.emailPlaceholder}</p>
                  <PlaceholderBadge status="placeholder" />
                </div>
              </div>

              <div className="pt-4 border-t border-border-subtle flex items-start gap-3">
                <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-navy-primary">Office Timings</h3>
                  <p className="text-xs text-text-secondary">{siteConfig.officeHoursPlaceholder}</p>
                  <PlaceholderBadge status="placeholder" />
                </div>
              </div>

              <div className="pt-4 border-t border-border-subtle">
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-navy-primary hover:text-gold transition-colors"
                >
                  <Instagram className="w-4 h-4 text-gold" aria-hidden="true" />
                  <span>Follow @cmshrijanakpuri on Instagram</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Google Maps Embed Placeholder Block */}
            <div className="bg-white border border-border-subtle rounded-[8px] overflow-hidden">
              {siteConfig.googleMapsEmbedUrl ? (
                <iframe
                  title="School location map"
                  src={siteConfig.googleMapsEmbedUrl}
                  className="w-full h-64 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="p-6 bg-bg-soft text-center space-y-2">
                  <MapPin className="w-6 h-6 text-gold mx-auto" aria-hidden="true" />
                  <h3 className="text-sm font-serif font-semibold text-navy-primary">
                    Google Maps Embed Placeholder
                  </h3>
                  <p className="text-xs text-text-secondary max-w-sm mx-auto leading-relaxed">
                    Location: DESU Colony, Janakpuri, New Delhi – 110058. Paste the verified Google Maps embed URL into{' '}
                    <code className="text-navy-primary font-medium">siteConfig.googleMapsEmbedUrl</code> in{' '}
                    <code className="text-navy-primary font-medium">src/data/siteConfig.ts</code> to activate the interactive map.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
