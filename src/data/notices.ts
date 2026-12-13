import { Notice } from '../types';

export const noticesData: Notice[] = [
  {
    id: 'notice-01',
    title: 'Sample Notice: Academic Session Circular & Student Orientation',
    date: '2026-04-01',
    year: 2026,
    category: 'General',
    summary:
      'Placeholder circular template for school administration to publish opening-of-term guidelines, timetable schedules, and assembly instructions.',
    body: [
      'This is a sample notice entry created to demonstrate how official circulars and announcements will appear once published by the school administration.',
      'Verified dates, class-wise reporting timings, and official Directorate of Education circular references will be updated here before public launch.',
    ],
    pdfUrl: undefined,
    pdfLabel: 'Circular PDF (pending upload)',
    isPinned: true,
    status: 'placeholder',
  },
  {
    id: 'notice-02',
    title: 'Sample Notice: Admission Schedule & Document Verification Guidelines',
    date: '2026-03-18',
    year: 2026,
    category: 'Admissions',
    summary:
      'Placeholder notification referencing Directorate of Education admission guidelines for Classes VI–XII. Exact dates and seats to be confirmed.',
    body: [
      'All admission timelines, eligibility criteria, and registration procedures follow official notifications issued by the Directorate of Education, Government of NCT of Delhi.',
      'Parents and guardians are requested to check this notice board regularly once official session dates are uploaded by the school office.',
    ],
    pdfUrl: undefined,
    pdfLabel: 'Admission Guidelines PDF (pending upload)',
    isPinned: true,
    status: 'placeholder',
  },
  {
    id: 'notice-03',
    title: 'Sample Notice: Periodic Assessment & Examination Schedule',
    date: '2026-02-24',
    year: 2026,
    category: 'Examinations',
    summary:
      'Placeholder announcement for term-end assessment schedules and parent-teacher review dates for Classes VI–XII.',
    body: [
      'Official date sheets and examination instructions for Middle, Secondary, and Senior Secondary classes will be published here after approval by the Examination Committee.',
      'Students are advised to verify dates directly with their class teachers until official circulars are uploaded.',
    ],
    pdfUrl: undefined,
    pdfLabel: 'Date Sheet PDF (pending upload)',
    status: 'placeholder',
  },
  {
    id: 'notice-04',
    title: 'Sample Notice: Technology & STEM Learning Activity Update',
    date: '2026-02-10',
    year: 2026,
    category: 'Academic Updates',
    summary:
      'Draft update regarding STEM laboratory sessions and student participation in technology-based learning initiatives (details to be verified).',
    body: [
      'Draft announcement covering school STEM laboratory sessions and robotics practice schedules.',
      'Exact programme schedules, batch timings, and coordinator instructions are to be confirmed by the school administration.',
    ],
    pdfUrl: undefined,
    pdfLabel: 'STEM Schedule PDF (pending upload)',
    status: 'to_be_verified',
  },
  {
    id: 'notice-05',
    title: 'Sample Notice: Gazetted Holiday & School Closure Notification',
    date: '2026-01-24',
    year: 2026,
    category: 'Holidays',
    summary:
      'Placeholder template for holiday declarations aligned with the Government of NCT of Delhi academic calendar.',
    body: [
      'Official holiday notifications and adjusted school timings as notified by the Directorate of Education will be posted in this category.',
    ],
    pdfUrl: undefined,
    pdfLabel: 'Holiday Circular PDF (pending upload)',
    status: 'placeholder',
  },
  {
    id: 'notice-06',
    title: 'Sample Notice: Annual Co-Curricular & Cultural Showcase',
    date: '2025-11-14',
    year: 2025,
    category: 'Events',
    summary:
      'Placeholder event circular for inter-house cultural, literary, and student activity programmes.',
    body: [
      'This entry demonstrates archived notices from an earlier academic year so the year filter and archive search can be tested end-to-end.',
      'Replace with verified historical circulars or archive documents from the school office.',
    ],
    pdfUrl: undefined,
    pdfLabel: 'Event Circular PDF (pending upload)',
    status: 'placeholder',
  },
];
