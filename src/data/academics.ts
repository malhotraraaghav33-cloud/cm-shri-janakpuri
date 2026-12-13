import {
  AcademicCalendarRow,
  AcademicResource,
  AcademicStage,
  AcademicStream,
} from '../types';

export const academicStagesData: AcademicStage[] = [
  {
    id: 'stage-middle',
    name: 'Middle Stage',
    classes: 'Classes VI – VIII',
    summary:
      'Foundational transition across languages, mathematics, sciences, social studies, and exploratory technology activities.',
    focusAreas: [
      'Conceptual clarity across core subjects (syllabi to be confirmed)',
      'Guided laboratory & project-based learning',
      'Co-curricular & foundational skill development',
    ],
    status: 'verified',
  },
  {
    id: 'stage-secondary',
    name: 'Secondary Stage',
    classes: 'Classes IX – X',
    summary:
      'Structured academic preparation building analytical depth, scientific inquiry, and board-level readiness.',
    focusAreas: [
      'Core secondary curriculum (board & syllabus details to be confirmed)',
      'Practical assessments & laboratory work',
      'Academic guidance and co-scholastic engagement',
    ],
    status: 'verified',
  },
  {
    id: 'stage-senior-secondary',
    name: 'Senior Secondary Stage',
    classes: 'Classes XI – XII',
    summary:
      'Higher secondary education preparing learners for university study, specialised domains, and career pathways.',
    focusAreas: [
      'Specialised stream options (to be confirmed by school administration)',
      'Independent research, practicals & project work',
      'Career & higher-education readiness',
    ],
    status: 'verified',
  },
];

export const academicStreamsData: AcademicStream[] = [
  {
    id: 'stream-science',
    name: 'Science / STEM Pathway (to be confirmed)',
    subjectsPlaceholder:
      'Exact subject combinations (e.g., Physics, Chemistry, Mathematics, Biology, Computer Science) to be confirmed by school administration.',
    status: 'placeholder',
  },
  {
    id: 'stream-commerce',
    name: 'Commerce Pathway (to be confirmed)',
    subjectsPlaceholder:
      'Availability and exact subject electives (e.g., Accountancy, Business Studies, Economics) to be confirmed by school administration.',
    status: 'placeholder',
  },
  {
    id: 'stream-humanities',
    name: 'Humanities / Arts Pathway (to be confirmed)',
    subjectsPlaceholder:
      'Availability and exact humanities/language electives to be confirmed by school administration.',
    status: 'placeholder',
  },
];

export const teachingMethodologyPoints = [
  {
    title: 'Concept-Driven Classroom Instruction',
    detail:
      'Structured lesson planning aligned with Directorate of Education, GNCTD academic guidelines (specific pedagogy circulars to be confirmed).',
    status: 'placeholder' as const,
  },
  {
    title: 'Technology & Hands-On Inquiry',
    detail:
      'Integration of STEM activities and technology-based learning initiatives to complement theoretical instruction (details to be verified).',
    status: 'to_be_verified' as const,
  },
  {
    title: 'Continuous Assessment & Feedback',
    detail:
      'Regular formative check-ins, practical records, and parent–teacher reviews to support steady student progress (schedule to be confirmed).',
    status: 'placeholder' as const,
  },
];

export const academicCalendarData: AcademicCalendarRow[] = [
  {
    id: 'cal-1',
    term: 'Term I (Placeholder)',
    activity: 'Session Commencement & Orientation',
    tentativeWindow: 'As per DoE Academic Calendar (to be confirmed)',
    status: 'placeholder',
  },
  {
    id: 'cal-2',
    term: 'Term I (Placeholder)',
    activity: 'Periodic Assessments & Mid-Term Evaluation',
    tentativeWindow: 'Dates to be notified by Examination Committee',
    status: 'placeholder',
  },
  {
    id: 'cal-3',
    term: 'Term II (Placeholder)',
    activity: 'Co-Curricular, STEM & Sports Showcase',
    tentativeWindow: 'Schedule to be confirmed',
    status: 'placeholder',
  },
  {
    id: 'cal-4',
    term: 'Term II (Placeholder)',
    activity: 'Annual / Board Practical & Theory Examinations',
    tentativeWindow: 'As per official examination schedule (to be confirmed)',
    status: 'placeholder',
  },
];

export const academicResourcesData: AcademicResource[] = [
  {
    id: 'res-syllabus',
    title: 'Class-wise Syllabus & Subject List (Classes VI–XII)',
    description: 'Official syllabus booklet and subject matrix — pending upload by academic department.',
    fileUrl: undefined,
    status: 'placeholder',
  },
  {
    id: 'res-calendar',
    title: 'Academic Calendar & Holiday List',
    description: 'Session-wise Directorate of Education calendar — pending upload by school office.',
    fileUrl: undefined,
    status: 'placeholder',
  },
  {
    id: 'res-booklist',
    title: 'Prescribed Textbooks & Reference Guide',
    description: 'Class-wise NCERT/prescribed book list — pending confirmation by school administration.',
    fileUrl: undefined,
    status: 'placeholder',
  },
];
