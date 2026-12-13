import { ArrowRight, Camera, MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { siteConfig } from '../../data/siteConfig';
import { Button } from '../ui/Button';

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="School welcome banner"
      className="relative bg-navy-primary text-white overflow-hidden border-b border-gold/30"
    >
      {/* Campus Photograph / Navy Institutional Backdrop */}
      <div className="absolute inset-0">
        {siteConfig.heroImagePath ? (
          <img
            src={siteConfig.heroImagePath}
            alt="Dr. B. R. Ambedkar CM SHRI School, DESU Colony, Janakpuri campus"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-navy-primary via-navy-secondary to-[#0E2038] relative">
            <svg
              className="absolute inset-0 w-full h-full opacity-[0.07]"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id="hero-grid"
                  width="64"
                  height="64"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 64 0 L 0 0 0 64"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="0.75"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hero-grid)" />
            </svg>
          </div>
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy-primary/92 via-navy-primary/76 to-navy-primary/35"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[1.5px] w-8 bg-gold inline-block" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                {siteConfig.department}
              </span>
            </div>

            <div className="space-y-2">
              <p className="text-sm sm:text-base font-medium text-gold/95 tracking-wide">
                Dr. B. R. Ambedkar CM SHRI School · DESU Colony, Janakpuri
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-serif font-bold text-white leading-[1.1] tracking-tight">
                Empowering Minds.
                <br />
                Building Futures.
              </h1>
            </div>

            <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-[60ch]">
              {siteConfig.officialName} at DESU Colony, Janakpuri is a co-educational
              Delhi Government Senior Secondary school serving Classes VI–XII with
              structured academics, scientific inquiry, and holistic student development.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Button to="/about" variant="gold" size="lg">
                <span>Explore Our School</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button to="/notices" variant="gold-outline" size="lg">
                Official Notices
              </Button>
            </div>

            <div className="pt-4 border-t border-white/20 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/85 tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                DESU Colony, Janakpuri, New Delhi – 110058
              </span>
              <span>School ID: {siteConfig.schoolId}</span>
              <span>UDISE: {siteConfig.udiseCode}</span>
            </div>
          </motion.div>

          {/* Right-side DBRA CM SHRI Campus Photograph Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-[8px] border border-white/25 bg-navy-secondary/80 backdrop-blur-xs p-3 shadow-2xl">
              {siteConfig.heroImagePath ? (
                <div className="relative aspect-[4/3] rounded-[6px] overflow-hidden border border-gold/40">
                  <img
                    src={siteConfig.heroImagePath}
                    alt="DBRA CM SHRI School, DESU Colony, Janakpuri campus"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-primary/95 via-navy-primary/65 to-transparent p-4 pt-10"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                      DBRA CM SHRI · DESU Colony, Janakpuri
                    </p>
                    <p className="text-sm font-serif font-semibold text-white mt-0.5">
                      {siteConfig.officialName}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="aspect-[4/3] rounded-[6px] border border-dashed border-gold/45 bg-navy-primary/65 flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-12 h-12 rounded-[6px] bg-navy-secondary border border-gold/50 flex items-center justify-center text-gold mb-3">
                    <Camera className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gold mb-1">
                    DBRA CM SHRI · DESU Colony, Janakpuri
                  </p>
                  <p className="text-sm font-medium text-white max-w-[30ch]">
                    {siteConfig.heroImageCaption}
                  </p>
                </div>
              )}
              <div className="px-2 pt-3 pb-1 flex flex-wrap items-center justify-between gap-2 text-[11px] text-white/80">
                <span>{siteConfig.shortName}</span>
                <span>Classes VI–XII · Co-educational</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
