import { ContactSection } from '../components/home/ContactSection';
import { PageHero } from '../components/layout/PageHero';
import { Seo } from '../lib/seo';

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact Us"
        description="Campus address, office contact placeholders, map placeholder, and demo enquiry form for Dr. B. R. Ambedkar CM SHRI School, DESU Colony, Janakpuri, New Delhi – 110058."
      />

      <PageHero
        eyebrow="Reach Us"
        title="Contact the School"
        subtitle="DESU Colony, Janakpuri, New Delhi – 110058 · Directorate of Education, Government of NCT of Delhi."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <ContactSection />
    </>
  );
}
