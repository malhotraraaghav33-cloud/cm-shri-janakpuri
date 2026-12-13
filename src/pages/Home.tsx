import { AcademicsPreview } from '../components/home/AcademicsPreview';
import { AchievementsPreview } from '../components/home/AchievementsPreview';
import { ContactSection } from '../components/home/ContactSection';
import { FacilitiesShowcase } from '../components/home/FacilitiesShowcase';
import { GalleryPreview } from '../components/home/GalleryPreview';
import { HeroSection } from '../components/home/HeroSection';
import { HighlightsStats } from '../components/home/HighlightsStats';
import { IntroSection } from '../components/home/IntroSection';
import { NoticeBoardPreview } from '../components/home/NoticeBoardPreview';
import { PrincipalMessage } from '../components/home/PrincipalMessage';
import { StemSpotlight } from '../components/home/StemSpotlight';
import { StudentLifePreview } from '../components/home/StudentLifePreview';
import { Testimonials } from '../components/home/Testimonials';
import { UpcomingEvents } from '../components/home/UpcomingEvents';
import { Seo } from '../lib/seo';

export default function Home() {
  return (
    <>
      <Seo
        title="Dr. B. R. Ambedkar CM SHRI School, Janakpuri"
        description="Official website of Dr. B. R. Ambedkar CM SHRI School, DESU Colony, Janakpuri, New Delhi – 110058. Delhi Government co-educational Senior Secondary school (Classes VI–XII)."
      />
      <HeroSection />
      <IntroSection />
      <PrincipalMessage />
      <HighlightsStats />
      <AcademicsPreview />
      <StemSpotlight />
      <StudentLifePreview />
      <FacilitiesShowcase />
      <AchievementsPreview />
      <NoticeBoardPreview />
      <UpcomingEvents />
      <GalleryPreview />
      <Testimonials />
      <ContactSection />
    </>
  );
}
