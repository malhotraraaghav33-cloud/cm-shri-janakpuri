import { SiteConfig } from '../types';

export const siteConfig: SiteConfig = {
  officialName: 'Dr. B. R. Ambedkar CM SHRI School',
  shortName: 'CM SHRI DESU Colony Janakpuri',
  address: {
    line1: 'DESU Colony, Janakpuri',
    line2: 'West Delhi',
    cityPin: 'New Delhi – 110058',
    country: 'India',
    full: 'DESU Colony, Janakpuri, New Delhi – 110058, India',
  },
  schoolType: 'Delhi Government School',
  department: 'Directorate of Education, Government of NCT of Delhi',
  coEdStatus: 'Co-educational',
  classesOffered: 'Classes VI–XII',
  level: 'Senior Secondary',
  schoolId: '1618312',
  udiseCode: '07164100350',
  instagramUrl: 'https://www.instagram.com/cmshrijanakpuri',
  // Unverified contact fields — replace with official school administration details
  phonePlaceholder: 'Official phone number (to be confirmed by school administration)',
  emailPlaceholder: 'Official email address (to be confirmed by school administration)',
  officeHoursPlaceholder: 'Office hours (to be confirmed by school administration)',
  // Paste the official Google Maps embed iframe src URL below once verified
  googleMapsEmbedUrl: '',
  // Official CM SHRI School logo
  logoPath: '/assets/aistudio/552436711_17843817831578972_539080440813497381_n_85a10fcc.jpg',
  // Official school campus photograph
  heroImagePath: '/assets/aistudio/images__2__b030212b.jpg',
  heroImageCaption: 'Dr. B. R. Ambedkar CM SHRI School, DESU Colony, Janakpuri Campus',
  introImages: [
    {
      id: 'intro-campus-1',
      imagePath: '/assets/aistudio/images__2__b030212b.jpg',
      caption: 'Main school building at DESU Colony, Janakpuri',
      aspectRatio: '4/3',
    },
    {
      id: 'intro-campus-2',
      imagePath: '/assets/aistudio/1791625937301_49161d8e.jpg',
      caption: 'STEM Lab Inauguration & campus programme stage',
      aspectRatio: '4/3',
    },
    {
      id: 'intro-campus-3',
      imagePath: '/assets/aistudio/images__1__93dbd305.jpg',
      caption: 'School programme and student–guest interaction',
      aspectRatio: '16/9',
    },
  ],
  reviewNotice: 'Website content under review by school administration.',
};
