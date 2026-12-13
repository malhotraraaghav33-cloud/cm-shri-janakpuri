export type VerificationStatus = 'verified' | 'placeholder' | 'to_be_verified';

export type NoticeCategory =
  | 'General'
  | 'Admissions'
  | 'Examinations'
  | 'Holidays'
  | 'Events'
  | 'Academic Updates';

export interface Notice {
  id: string;
  title: string;
  date: string; // ISO YYYY-MM-DD or descriptive
  year: number;
  category: NoticeCategory;
  summary: string;
  body: string[];
  pdfUrl?: string;
  pdfLabel?: string;
  isPinned?: boolean;
  status: VerificationStatus;
}

export interface SchoolEvent {
  id: string;
  title: string;
  dateLabel: string;
  monthShort: string;
  dayNumber: string;
  year: number;
  location: string;
  category: string;
  summary: string;
  description: string[];
  imagePath?: string;
  imageCaption: string;
  status: VerificationStatus;
}

export type AchievementCategory =
  | 'Robotics & STEM'
  | 'Sports'
  | 'Academics'
  | 'Cultural'
  | 'Competitions';

export interface Achievement {
  id: string;
  title: string;
  category: AchievementCategory;
  dateLabel: string;
  summary: string;
  details: string[];
  imagePath?: string;
  imageCaption: string;
  status: VerificationStatus;
}

export type GalleryCategory =
  | 'School Events'
  | 'Sports'
  | 'Cultural Activities'
  | 'STEM & Robotics'
  | 'Celebrations'
  | 'Classroom Activities'
  | 'Competitions';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  mediaType: 'image' | 'video';
  imagePath?: string;
  caption: string;
  aspectRatio?: '4/3' | '3/4' | '16/9' | '1/1';
  status: VerificationStatus;
}

export interface Facility {
  id: string;
  name: string;
  shortTitle: string;
  summary: string;
  description: string;
  highlights: string[];
  imagePath?: string;
  imageCaption: string;
  status: VerificationStatus;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  status: VerificationStatus;
}

export interface DisclosureDocument {
  id: string;
  label: string;
  valueOrNote: string;
  documentStatus: 'Available' | 'Pending upload';
  fileUrl?: string;
  verificationStatus: VerificationStatus;
}

export interface DisclosureSection {
  id: string;
  title: string;
  description: string;
  items: DisclosureDocument[];
}

export interface AcademicStage {
  id: string;
  name: string;
  classes: string;
  summary: string;
  focusAreas: string[];
  status: VerificationStatus;
}

export interface AcademicStream {
  id: string;
  name: string;
  subjectsPlaceholder: string;
  status: VerificationStatus;
}

export interface AcademicResource {
  id: string;
  title: string;
  description: string;
  fileUrl?: string;
  status: VerificationStatus;
}

export interface AcademicCalendarRow {
  id: string;
  term: string;
  activity: string;
  tentativeWindow: string;
  status: VerificationStatus;
}

export interface StudentLifeArea {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  activities: string[];
  imagePath?: string;
  imageCaption: string;
  status: VerificationStatus;
}

export interface Testimonial {
  id: string;
  quote: string;
  authorLabel: string;
  role: string;
  status: VerificationStatus;
}

export interface PrincipalMessageData {
  name: string;
  designation: string;
  imagePath?: string;
  imageCaption: string;
  excerpt: string;
  fullMessage: string[];
  status: VerificationStatus;
}

export interface SiteConfig {
  officialName: string;
  shortName: string;
  address: {
    line1: string;
    line2: string;
    cityPin: string;
    country: string;
    full: string;
  };
  schoolType: string;
  department: string;
  coEdStatus: string;
  classesOffered: string;
  level: string;
  schoolId: string;
  udiseCode: string;
  instagramUrl: string;
  phonePlaceholder: string;
  emailPlaceholder: string;
  officeHoursPlaceholder: string;
  googleMapsEmbedUrl: string;
  logoPath?: string;
  heroImagePath?: string;
  heroImageCaption: string;
  introImages: Array<{
    id: string;
    imagePath?: string;
    caption: string;
    aspectRatio: '4/3' | '3/4' | '16/9' | '1/1';
  }>;
  reviewNotice: string;
}

export interface NavSubItem {
  label: string;
  to: string;
  description?: string;
}

export interface NavItem {
  label: string;
  to: string;
  children?: NavSubItem[];
}

export interface AdmissionEnquiryPayload {
  studentName: string;
  parentName: string;
  mobile: string;
  email: string;
  classApplyingFor: string;
  previousSchool?: string;
  message: string;
  consent: boolean;
  website?: string; // honeypot
}

export interface ContactEnquiryPayload {
  name: string;
  mobile: string;
  email: string;
  subject: string;
  message: string;
  consent: boolean;
  website?: string; // honeypot
}

export interface SubmissionResult {
  success: boolean;
  isDemo: boolean;
  referenceId: string;
  message: string;
  submittedAt: string;
}

export interface SearchResultItem {
  id: string;
  title: string;
  type: 'Page' | 'Notice' | 'Event' | 'Achievement' | 'Facility';
  subtitle: string;
  to: string;
}
