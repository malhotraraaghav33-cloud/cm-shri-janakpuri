import { DisclosureSection } from '../types';

export const disclosureSectionsData: DisclosureSection[] = [
  {
    id: 'disc-general',
    title: '01. General Information',
    description: 'Verified institutional identifiers and official administrative fields.',
    items: [
      {
        id: 'gen-1',
        label: 'Name of the School',
        valueOrNote: 'Dr. B. R. Ambedkar CM SHRI School (DESU Colony, Janakpuri)',
        documentStatus: 'Available',
        verificationStatus: 'verified',
      },
      {
        id: 'gen-2',
        label: 'School ID & UDISE Code',
        valueOrNote: 'School ID: 1618312 | UDISE Code: 07164100350',
        documentStatus: 'Available',
        verificationStatus: 'verified',
      },
      {
        id: 'gen-3',
        label: 'Complete Address',
        valueOrNote: 'DESU Colony, Janakpuri, New Delhi – 110058, India',
        documentStatus: 'Available',
        verificationStatus: 'verified',
      },
      {
        id: 'gen-4',
        label: 'School Type & Governing Department',
        valueOrNote:
          'Co-educational, Classes VI–XII, Senior Secondary · Directorate of Education, Government of NCT of Delhi',
        documentStatus: 'Available',
        verificationStatus: 'verified',
      },
      {
        id: 'gen-5',
        label: 'Name of the Principal',
        valueOrNote: "Principal's Name (to be confirmed by school administration)",
        documentStatus: 'Pending upload',
        verificationStatus: 'placeholder',
      },
      {
        id: 'gen-6',
        label: 'Official Email & Contact Number',
        valueOrNote: 'To be confirmed by school administration',
        documentStatus: 'Pending upload',
        verificationStatus: 'placeholder',
      },
    ],
  },
  {
    id: 'disc-affiliation',
    title: '02. Affiliation & Recognition',
    description: 'Official recognition letters and board affiliation records (pending verification).',
    items: [
      {
        id: 'aff-1',
        label: 'Directorate of Education Recognition / Establishment Order',
        valueOrNote: 'Official recognition document to be uploaded by school administration.',
        documentStatus: 'Pending upload',
        verificationStatus: 'placeholder',
      },
      {
        id: 'aff-2',
        label: 'Board Affiliation Certificate & Affiliation Number',
        valueOrNote: 'Board affiliation details and certificate copy to be verified and uploaded.',
        documentStatus: 'Pending upload',
        verificationStatus: 'placeholder',
      },
    ],
  },
  {
    id: 'disc-infrastructure',
    title: '03. Infrastructure Particulars',
    description: 'Campus area, classrooms, laboratories, library, and accessibility compliance records.',
    items: [
      {
        id: 'inf-1',
        label: 'Campus Area, Classrooms & Laboratories Inventory',
        valueOrNote: 'Verified counts and room dimensions to be confirmed by school administration.',
        documentStatus: 'Pending upload',
        verificationStatus: 'placeholder',
      },
      {
        id: 'inf-2',
        label: 'Drinking Water, Sanitation & Accessibility Facilities',
        valueOrNote: 'Infrastructure compliance declaration pending administrative upload.',
        documentStatus: 'Pending upload',
        verificationStatus: 'placeholder',
      },
    ],
  },
  {
    id: 'disc-staff',
    title: '04. Staff Details',
    description: 'Teaching and non-teaching staff roster as per official school records.',
    items: [
      {
        id: 'stf-1',
        label: 'Principal, PGT, TGT & Support Staff Statement',
        valueOrNote: 'Verified staff strength and roster to be uploaded by school office.',
        documentStatus: 'Pending upload',
        verificationStatus: 'placeholder',
      },
    ],
  },
  {
    id: 'disc-academic',
    title: '05. Academic Information',
    description: 'Academic calendar, fee notifications, and parent–teacher association records.',
    items: [
      {
        id: 'aca-1',
        label: 'Academic Calendar & Textbook List',
        valueOrNote: 'Session-wise academic calendar document pending upload.',
        documentStatus: 'Pending upload',
        verificationStatus: 'placeholder',
      },
      {
        id: 'aca-2',
        label: 'School Management Committee (SMC) / PTA Details',
        valueOrNote: 'Official committee list to be confirmed and uploaded.',
        documentStatus: 'Pending upload',
        verificationStatus: 'placeholder',
      },
    ],
  },
  {
    id: 'disc-results',
    title: '06. Results',
    description: 'Official board examination results summary (published only upon verification).',
    items: [
      {
        id: 'res-1',
        label: 'Class X & Class XII Board Result Statement',
        valueOrNote: 'No unverified percentages are displayed. Official records pending upload.',
        documentStatus: 'Pending upload',
        verificationStatus: 'placeholder',
      },
    ],
  },
  {
    id: 'disc-certificates',
    title: '07. Certificates',
    description: 'Mandatory statutory certificates uploaded as signed PDFs by the administration.',
    items: [
      {
        id: 'cert-1',
        label: 'Land / Building Certificate',
        valueOrNote: 'Pending verification and PDF upload.',
        documentStatus: 'Pending upload',
        verificationStatus: 'placeholder',
      },
      {
        id: 'cert-2',
        label: 'No Objection Certificate (NOC)',
        valueOrNote: 'Pending verification and PDF upload.',
        documentStatus: 'Pending upload',
        verificationStatus: 'placeholder',
      },
    ],
  },
  {
    id: 'disc-safety',
    title: '08. Safety Documentation',
    description: 'Building safety, fire safety, and water/sanitation inspection certificates.',
    items: [
      {
        id: 'saf-1',
        label: 'Building Safety Certificate',
        valueOrNote: 'Pending verification and PDF upload.',
        documentStatus: 'Pending upload',
        verificationStatus: 'placeholder',
      },
      {
        id: 'saf-2',
        label: 'Fire Safety Certificate',
        valueOrNote: 'Pending verification and PDF upload.',
        documentStatus: 'Pending upload',
        verificationStatus: 'placeholder',
      },
      {
        id: 'saf-3',
        label: 'Safe Drinking Water & Sanitary Condition Certificate',
        valueOrNote: 'Pending verification and PDF upload.',
        documentStatus: 'Pending upload',
        verificationStatus: 'placeholder',
      },
    ],
  },
  {
    id: 'disc-other',
    title: '09. Other Required Disclosures',
    description: 'Additional Directorate of Education and statutory public disclosures.',
    items: [
      {
        id: 'oth-1',
        label: 'Additional Public Disclosure Annexures',
        valueOrNote: 'Reserved for supplementary circulars and statutory notices.',
        documentStatus: 'Pending upload',
        verificationStatus: 'placeholder',
      },
    ],
  },
];
