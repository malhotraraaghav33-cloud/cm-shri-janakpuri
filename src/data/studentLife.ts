import { StudentLifeArea } from '../types';

export const studentLifeData: StudentLifeArea[] = [
  {
    id: 'sports',
    title: 'Sports & Physical Education',
    shortDesc: 'Outdoor athletics, team games, fitness routines, and inter-house tournaments.',
    fullDesc:
      'Physical education forms an integral part of student life across Classes VI–XII. Specific team disciplines, coaching schedules, and inter-zonal participation details are maintained as placeholders until confirmed by the Physical Education department.',
    activities: [
      'Morning fitness & open gym participation (to be confirmed)',
      'Inter-house athletics & team games (to be confirmed)',
      'Zonal / Directorate of Education sports events (to be confirmed)',
    ],
    imagePath: undefined,
    imageCaption: 'Sports & athletics activity photograph – to be supplied',
    status: 'placeholder',
  },
  {
    id: 'cultural',
    title: 'Cultural Programmes',
    shortDesc: 'Music, dance, theatre, literary assemblies, and national day celebrations.',
    fullDesc:
      'Cultural programmes give students across Middle, Secondary, and Senior Secondary stages a stage for creative expression, language fluency, and collaborative performance.',
    activities: [
      'Morning assembly presentations & thematic days (to be confirmed)',
      'Annual cultural showcase & literary events (to be confirmed)',
      'Art, music & theatre workshops (to be confirmed)',
    ],
    imagePath: undefined,
    imageCaption: 'Cultural programme photograph – to be supplied',
    status: 'placeholder',
  },
  {
    id: 'clubs',
    title: 'Clubs, Societies & Student Council',
    shortDesc: 'Student leadership roles, house systems, eco-initiatives, and STEM/quiz clubs.',
    fullDesc:
      'Student clubs and leadership councils foster responsibility, teamwork, and peer mentorship. The official list of active clubs and elected council roles will be updated upon school confirmation.',
    activities: [
      'Robotics & STEM exploration activities (details to be verified)',
      'Quiz & film/literary appreciation activities (details to be verified)',
      'Student Council & House Prefectorial Board (to be confirmed)',
    ],
    imagePath: undefined,
    imageCaption: 'Clubs & student council photograph – to be supplied',
    status: 'placeholder',
  },
  {
    id: 'competitions',
    title: 'Competitions & Quizzes',
    shortDesc: 'Academic olympiads, robotics challenges, debate, and inter-school quiz forums.',
    fullDesc:
      'Students are encouraged to participate in district, state, national, and international learning competitions. Draft stories include robotics/WRO-related participation and Footprint International Film Festival quiz recognition (details to be verified).',
    activities: [
      'Robotics & STEM competitions (details to be verified)',
      'Quiz & film literacy forums (details to be verified)',
      'Inter-school debate, science exhibition & olympiads (to be confirmed)',
    ],
    imagePath: undefined,
    imageCaption: 'Student competition photograph – to be supplied',
    status: 'to_be_verified',
  },
  {
    id: 'visits',
    title: 'Educational Activities & Visits',
    shortDesc: 'Science exhibitions, museum visits, workshops, and experiential field learning.',
    fullDesc:
      'Experiential outings and campus workshops connect classroom concepts with real-world institutions across New Delhi. Verified trip calendars will be published by the school administration.',
    activities: [
      'Science & museum educational excursions (to be confirmed)',
      'Guest talks & career orientation sessions (to be confirmed)',
    ],
    imagePath: undefined,
    imageCaption: 'Educational visit photograph – to be supplied',
    status: 'placeholder',
  },
  {
    id: 'community',
    title: 'Community Engagement',
    shortDesc: 'Civic awareness, environmental stewardship, health drives, and neighbourhood outreach.',
    fullDesc:
      'Guided by Dr. B. R. Ambedkar’s ideals of equality, public service, and constitutional values, community initiatives encourage students to engage thoughtfully with society.',
    activities: [
      'Cleanliness, plantation & sustainability drives (to be confirmed)',
      'Constitutional values & civic awareness observances (to be confirmed)',
      'Parent–community partnership programmes (to be confirmed)',
    ],
    imagePath: undefined,
    imageCaption: 'Community outreach photograph – to be supplied',
    status: 'placeholder',
  },
];
