import { ArrowLeft, Home } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Seo } from '../lib/seo';

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page Not Found"
        description="The requested page could not be found on the Dr. B. R. Ambedkar CM SHRI School, Janakpuri website."
      />

      <section className="py-24 bg-white">
        <div className="max-w-xl mx-auto px-4 text-center space-y-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold">
            Error 404
          </p>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-navy-primary">
            Page Not Found
          </h1>
          <p className="text-text-secondary leading-relaxed">
            The page you are looking for may have been moved or is not available at this address. Please return to the homepage or explore the school sections below.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button to="/" variant="primary">
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>Go to Homepage</span>
            </Button>
            <Button to="/notices" variant="outline">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>View Notices</span>
            </Button>
            <Button to="/mandatory-disclosure" variant="secondary">
              Mandatory Disclosure
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
