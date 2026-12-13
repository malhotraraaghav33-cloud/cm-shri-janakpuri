import { ExternalLink, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../data/siteConfig';
import { SchoolCrest } from './Header';

export function Footer() {
  return (
    <footer className="bg-navy-primary text-white border-t border-gold/30">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand & Verified School Identity */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <SchoolCrest />
              <div>
                <h2 className="text-base font-serif font-semibold text-white leading-snug">
                  {siteConfig.officialName}
                </h2>
                <p className="text-xs text-gold mt-0.5">{siteConfig.shortName}</p>
              </div>
            </div>
            <p className="text-sm text-white/80 leading-relaxed max-w-xs">
              Co-educational Delhi Government Senior Secondary School (Classes VI–XII)
              under the Directorate of Education, Government of NCT of Delhi.
            </p>
            <p className="text-xs text-white/75 tabular-nums">
              School ID: {siteConfig.schoolId} · UDISE Code: {siteConfig.udiseCode}
            </p>
            <div className="pt-1">
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-white/90 hover:text-gold transition-colors border border-white/20 rounded-[6px] px-3 py-2"
              >
                <Instagram className="w-4 h-4 text-gold" aria-hidden="true" />
                <span>Official Instagram (@cmshrijanakpuri)</span>
                <ExternalLink className="w-3 h-3 opacity-75" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-serif font-semibold text-white mb-4 pb-2 border-b border-white/15">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/about" className="hover:text-gold transition-colors">
                  About the School
                </Link>
              </li>
              <li>
                <Link to="/student-life" className="hover:text-gold transition-colors">
                  Student Life &amp; Clubs
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="hover:text-gold transition-colors">
                  Campus Facilities
                </Link>
              </li>
              <li>
                <Link to="/achievements" className="hover:text-gold transition-colors">
                  Achievements
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-gold transition-colors">
                  Photo &amp; Video Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-gold transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Academics & Important Documents */}
          <div>
            <h3 className="text-sm font-serif font-semibold text-white mb-4 pb-2 border-b border-white/15">
              Academics &amp; Documents
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/academics" className="hover:text-gold transition-colors">
                  Academic Stages (VI–XII)
                </Link>
              </li>
              <li>
                <Link to="/admissions" className="hover:text-gold transition-colors">
                  Admissions Overview
                </Link>
              </li>
              <li>
                <Link to="/notices" className="hover:text-gold transition-colors">
                  News &amp; Official Notices
                </Link>
              </li>
              <li>
                <Link
                  to="/mandatory-disclosure"
                  className="text-gold hover:underline font-medium inline-block"
                >
                  Mandatory Public Disclosure
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-sm font-serif font-semibold text-white mb-4 pb-2 border-b border-white/15">
              Campus Address
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                <span>{siteConfig.address.full}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                <span className="text-white/65 text-xs">{siteConfig.phonePlaceholder}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                <span className="text-white/65 text-xs">{siteConfig.emailPlaceholder}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Governance & Legal Strip */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/70">
          <div className="space-y-1">
            <p>
              &copy; {new Date().getFullYear()} {siteConfig.officialName}, DESU Colony, Janakpuri.
            </p>
            <p className="text-gold/90">{siteConfig.reviewNotice}</p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/accessibility" className="hover:text-white transition-colors">
              Accessibility Statement
            </Link>
            <Link to="/mandatory-disclosure" className="hover:text-white transition-colors">
              Public Disclosure
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
