import { achievementsData } from '../data/achievements';
import {
  academicCalendarData,
  academicResourcesData,
  academicStagesData,
  academicStreamsData,
} from '../data/academics';
import { admissionsData } from '../data/admissions';
import { disclosureSectionsData } from '../data/disclosure';
import { eventsData } from '../data/events';
import { facilitiesData } from '../data/facilities';
import { faqsData } from '../data/faqs';
import { galleryData } from '../data/gallery';
import { noticesData } from '../data/notices';
import { principalMessage } from '../data/principal';
import { siteConfig } from '../data/siteConfig';
import { studentLifeData } from '../data/studentLife';
import { testimonialsData } from '../data/testimonials';
import {
  Achievement,
  AdmissionEnquiryPayload,
  ContactEnquiryPayload,
  DisclosureSection,
  Facility,
  FaqItem,
  GalleryItem,
  Notice,
  PrincipalMessageData,
  SchoolEvent,
  SearchResultItem,
  SiteConfig,
  StudentLifeArea,
  SubmissionResult,
  Testimonial,
} from '../types';

const delay = (ms = 120) => new Promise((resolve) => setTimeout(resolve, ms));

// TODO: replace with Supabase query to `site_settings` table
export async function getSiteConfig(): Promise<SiteConfig> {
  return siteConfig;
}

// TODO: replace with Supabase query to `principal_message` table
export async function getPrincipalMessage(): Promise<PrincipalMessageData> {
  await delay(60);
  return principalMessage;
}

// TODO: replace with Supabase query to `notices` table ordered by date desc
export async function getNotices(): Promise<Notice[]> {
  await delay(140);
  return [...noticesData].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}

// TODO: replace with Supabase query to `notices` table by id
export async function getNoticeById(id: string): Promise<Notice | undefined> {
  await delay(80);
  return noticesData.find((item) => item.id === id);
}

// TODO: replace with Supabase query to `events` table
export async function getEvents(): Promise<SchoolEvent[]> {
  await delay(120);
  return eventsData;
}

// TODO: replace with Supabase query to `events` table by id
export async function getEventById(id: string): Promise<SchoolEvent | undefined> {
  await delay(80);
  return eventsData.find((item) => item.id === id);
}

// TODO: replace with Supabase query to `achievements` table
export async function getAchievements(): Promise<Achievement[]> {
  await delay(100);
  return achievementsData;
}

// TODO: replace with Supabase query to `gallery_items` table
export async function getGalleryItems(): Promise<GalleryItem[]> {
  await delay(120);
  return galleryData;
}

// TODO: replace with Supabase query to `facilities` table
export async function getFacilities(): Promise<Facility[]> {
  await delay(80);
  return facilitiesData;
}

// TODO: replace with Supabase query to `faqs` table
export async function getFaqs(): Promise<FaqItem[]> {
  await delay(60);
  return faqsData;
}

// TODO: replace with Supabase query to `disclosure_documents` table
export async function getDisclosureSections(): Promise<DisclosureSection[]> {
  await delay(100);
  return disclosureSectionsData;
}

// TODO: replace with Supabase query to academic tables
export async function getAcademicsData() {
  await delay(60);
  return {
    stages: academicStagesData,
    streams: academicStreamsData,
    calendar: academicCalendarData,
    resources: academicResourcesData,
  };
}

// TODO: replace with Supabase query to admissions config table
export async function getAdmissionsData() {
  await delay(60);
  return admissionsData;
}

// TODO: replace with Supabase query to `student_life` table
export async function getStudentLifeAreas(): Promise<StudentLifeArea[]> {
  await delay(60);
  return studentLifeData;
}

// TODO: replace with Supabase query to `testimonials` table
export async function getTestimonials(): Promise<Testimonial[]> {
  await delay(60);
  return testimonialsData;
}

// TODO: replace with Supabase insert into `admission_enquiries` table (with Edge Function spam/honeypot check)
export async function submitAdmissionEnquiry(
  payload: AdmissionEnquiryPayload
): Promise<SubmissionResult> {
  await delay(650);
  if (payload.website && payload.website.trim().length > 0) {
    // Silent honeypot rejection
    return {
      success: true,
      isDemo: true,
      referenceId: 'DEMO-IGNORED',
      message: 'Demo submission recorded.',
      submittedAt: new Date().toISOString(),
    };
  }
  return {
    success: true,
    isDemo: true,
    referenceId: `DEMO-ADM-${Math.floor(100000 + Math.random() * 900000)}`,
    message:
      'Demo submission recorded locally. Because this site is currently in preview/demo mode, no data has been transmitted to the school.',
    submittedAt: new Date().toISOString(),
  };
}

// TODO: replace with Supabase insert into `contact_enquiries` table
export async function submitContactMessage(
  payload: ContactEnquiryPayload
): Promise<SubmissionResult> {
  await delay(650);
  if (payload.website && payload.website.trim().length > 0) {
    return {
      success: true,
      isDemo: true,
      referenceId: 'DEMO-IGNORED',
      message: 'Demo submission recorded.',
      submittedAt: new Date().toISOString(),
    };
  }
  return {
    success: true,
    isDemo: true,
    referenceId: `DEMO-MSG-${Math.floor(100000 + Math.random() * 900000)}`,
    message:
      'Demo message recorded locally. Because this site is currently in preview/demo mode, no message has been sent to the school.',
    submittedAt: new Date().toISOString(),
  };
}

// TODO: replace with Supabase full-text search RPC across tables
export async function searchSiteContent(query: string): Promise<SearchResultItem[]> {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const pageEntries: SearchResultItem[] = [
    { id: 'pg-home', title: 'Home', type: 'Page', subtitle: 'School overview and latest highlights', to: '/' },
    { id: 'pg-about', title: 'About Us', type: 'Page', subtitle: 'Identity, Vision & Mission, Principal Message, Management', to: '/about' },
    { id: 'pg-academics', title: 'Academics', type: 'Page', subtitle: 'Stages VI–XII, curriculum, calendar & resources', to: '/academics' },
    { id: 'pg-admissions', title: 'Admissions', type: 'Page', subtitle: 'Official Directorate of Education overview, downloads & FAQs', to: '/admissions' },
    { id: 'pg-student-life', title: 'Student Life', type: 'Page', subtitle: 'Sports, cultural activities, clubs & community', to: '/student-life' },
    { id: 'pg-facilities', title: 'Facilities', type: 'Page', subtitle: 'STEM lab, computer room, library, classrooms, open gym', to: '/facilities' },
    { id: 'pg-achievements', title: 'Achievements', type: 'Page', subtitle: 'Robotics, STEM, film quiz & student recognitions', to: '/achievements' },
    { id: 'pg-gallery', title: 'Gallery', type: 'Page', subtitle: 'Campus & event photo/video placeholders', to: '/gallery' },
    { id: 'pg-notices', title: 'News & Notices', type: 'Page', subtitle: 'Circulars, holiday updates & exam schedules', to: '/notices' },
    { id: 'pg-disclosure', title: 'Mandatory Public Disclosure', type: 'Page', subtitle: 'Statutory school tables and verification status', to: '/mandatory-disclosure' },
    { id: 'pg-contact', title: 'Contact Us', type: 'Page', subtitle: 'School address, office timings & contact form', to: '/contact' },
  ];

  const matchedPages = pageEntries.filter(
    (p) => p.title.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q)
  );

  const matchedNotices: SearchResultItem[] = noticesData
    .filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q)
    )
    .map((n) => ({
      id: n.id,
      title: n.title,
      type: 'Notice',
      subtitle: `${n.category} · ${n.date}`,
      to: `/notices/${n.id}`,
    }));

  const matchedEvents: SearchResultItem[] = eventsData
    .filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q)
    )
    .map((e) => ({
      id: e.id,
      title: e.title,
      type: 'Event',
      subtitle: `${e.category} · ${e.dateLabel}`,
      to: `/events/${e.id}`,
    }));

  const matchedAchievements: SearchResultItem[] = achievementsData
    .filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    )
    .map((a) => ({
      id: a.id,
      title: a.title,
      type: 'Achievement',
      subtitle: `${a.category} · ${a.dateLabel}`,
      to: `/achievements`,
    }));

  const matchedFacilities: SearchResultItem[] = facilitiesData
    .filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.summary.toLowerCase().includes(q)
    )
    .map((f) => ({
      id: f.id,
      title: f.name,
      type: 'Facility',
      subtitle: f.shortTitle,
      to: `/facilities`,
    }));

  return [
    ...matchedPages,
    ...matchedNotices,
    ...matchedEvents,
    ...matchedAchievements,
    ...matchedFacilities,
  ];
}
