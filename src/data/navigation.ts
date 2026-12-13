import { NavItem } from '../types';

export const navigationItems: NavItem[] = [
  {
    label: 'Home',
    to: '/',
  },
  {
    label: 'About Us',
    to: '/about',
    children: [
      { label: 'School Introduction', to: '/about#introduction' },
      { label: 'Vision & Mission', to: '/about#vision-mission' },
      { label: "Principal's Message", to: '/about#principal-message' },
      { label: 'School Management', to: '/about#management' },
      { label: 'Mandatory Public Disclosure', to: '/mandatory-disclosure' },
    ],
  },
  {
    label: 'Academics',
    to: '/academics',
    children: [
      { label: 'Academic Stages', to: '/academics#stages' },
      { label: 'Curriculum & Subjects', to: '/academics#curriculum' },
      { label: 'Examination System', to: '/academics#examinations' },
      { label: 'Academic Calendar', to: '/academics#calendar' },
      { label: 'Resources', to: '/academics#resources' },
    ],
  },
  {
    label: 'Admissions',
    to: '/admissions',
    children: [
      { label: 'Admission Overview', to: '/admissions#overview' },
      { label: 'Downloads & FAQs', to: '/admissions#faqs' },
    ],
  },
  {
    label: 'Student Life',
    to: '/student-life',
    children: [
      { label: 'Sports', to: '/student-life#sports' },
      { label: 'Cultural Activities', to: '/student-life#cultural' },
      { label: 'Clubs & Student Council', to: '/student-life#clubs' },
      { label: 'Community', to: '/student-life#community' },
    ],
  },
  {
    label: 'Facilities',
    to: '/facilities',
  },
  {
    label: 'Achievements',
    to: '/achievements',
  },
  {
    label: 'Gallery',
    to: '/gallery',
  },
  {
    label: 'News & Notices',
    to: '/notices',
  },
  {
    label: 'Contact Us',
    to: '/contact',
  },
];
