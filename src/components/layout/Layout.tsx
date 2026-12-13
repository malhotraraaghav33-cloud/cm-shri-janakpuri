import { useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnnouncementBar } from './AnnouncementBar';
import { BackToTop } from './BackToTop';
import { Footer } from './Footer';
import { Header } from './Header';

export function Layout() {
  const { pathname, hash } = useLocation();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
        }
      }, 60);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash, shouldReduceMotion]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-[6px] focus:bg-navy-primary focus:text-white focus:border focus:border-gold focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <AnnouncementBar />
      <Header />

      <main id="main-content" className="flex-1 outline-none" tabIndex={-1}>
        <motion.div
          key={pathname}
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.18 }}
        >
          <Outlet />
        </motion.div>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
