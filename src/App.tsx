import { lazy, Suspense } from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Skeleton } from './components/ui/Skeleton';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Academics = lazy(() => import('./pages/Academics'));
const Admissions = lazy(() => import('./pages/Admissions'));
const StudentLife = lazy(() => import('./pages/StudentLife'));
const Facilities = lazy(() => import('./pages/Facilities'));
const Achievements = lazy(() => import('./pages/Achievements'));
const Gallery = lazy(() => import('./pages/Gallery'));
const NewsNotices = lazy(() => import('./pages/NewsNotices'));
const NoticeDetail = lazy(() => import('./pages/NoticeDetail'));
const EventDetail = lazy(() => import('./pages/EventDetail'));
const MandatoryDisclosure = lazy(() => import('./pages/MandatoryDisclosure'));
const Contact = lazy(() => import('./pages/Contact'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Accessibility = lazy(() => import('./pages/Accessibility'));
const NotFound = lazy(() => import('./pages/NotFound'));

function RouteLoader() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
      <Skeleton className="h-12 w-2/3" />
      <Skeleton className="h-64 w-full" />
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Suspense fallback={<RouteLoader />}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="academics" element={<Academics />} />
            <Route path="admissions" element={<Admissions />} />
            <Route path="student-life" element={<StudentLife />} />
            <Route path="facilities" element={<Facilities />} />
            <Route path="achievements" element={<Achievements />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="notices" element={<NewsNotices />} />
            <Route path="notices/:id" element={<NoticeDetail />} />
            <Route path="events/:id" element={<EventDetail />} />
            <Route path="mandatory-disclosure" element={<MandatoryDisclosure />} />
            <Route path="contact" element={<Contact />} />
            <Route path="privacy-policy" element={<Privacy />} />
            <Route path="accessibility" element={<Accessibility />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </HashRouter>
  );
}
