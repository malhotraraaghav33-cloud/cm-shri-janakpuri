import React, { useState } from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { isValidEmail, isValidIndianMobile } from '../../lib/utils';
import { submitContactMessage } from '../../services/api';
import { SubmissionResult } from '../../types';
import { Button } from '../ui/Button';
import { FormField, Input, Textarea } from '../ui/FormControls';

interface ContactErrors {
  name?: string;
  mobile?: string;
  email?: string;
  subject?: string;
  message?: string;
  consent?: string;
}

const initialState = {
  name: '',
  mobile: '',
  email: '',
  subject: '',
  message: '',
  consent: false,
  website: '', // honeypot
};

export function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const validate = (): ContactErrors => {
    const next: ContactErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!form.mobile.trim()) {
      next.mobile = 'Please enter a 10-digit Indian mobile number.';
    } else if (!isValidIndianMobile(form.mobile)) {
      next.mobile = 'Enter a valid 10-digit mobile number starting with 6–9.';
    }
    if (!form.email.trim()) {
      next.email = 'Please enter an email address.';
    } else if (!isValidEmail(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please enter a subject.';
    if (form.message.trim().length < 15) {
      next.message = 'Please enter at least 15 characters.';
    }
    if (!form.consent) {
      next.consent = 'Please confirm that you understand this is a demo form.';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const response = await submitContactMessage(form);
      setResult(response);
      setForm(initialState);
    } catch {
      setSubmitError('Unable to complete demo submission. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white border border-border-subtle rounded-[8px] p-6 sm:p-8">
      <div
        role="status"
        className="mb-6 flex items-start gap-3 rounded-[6px] border border-gold/50 bg-bg-warm px-4 py-3 text-xs sm:text-sm text-navy-primary"
      >
        <Info className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <p className="font-semibold">
            Demo mode – submissions are not being sent to the school
          </p>
          <p className="text-text-secondary mt-0.5 text-xs">
            This contact form demonstrates validation and submission workflow locally. Please visit the campus office in DESU Colony, Janakpuri for official correspondence until live email/backend routing is enabled.
          </p>
        </div>
      </div>

      {result ? (
        <div className="rounded-[6px] border border-navy-primary/25 bg-bg-soft p-6 space-y-3">
          <div className="flex items-center gap-2.5 text-navy-primary">
            <CheckCircle2 className="w-5 h-5 text-gold shrink-0" aria-hidden="true" />
            <h3 className="text-lg font-serif font-semibold">
              Demo Message Recorded
            </h3>
          </div>
          <p className="text-sm text-text-primary leading-relaxed">{result.message}</p>
          <p className="text-xs text-text-secondary tabular-nums">
            Demo Reference ID: <span className="font-semibold text-navy-primary">{result.referenceId}</span>
          </p>
          <div className="pt-2">
            <Button variant="outline" size="sm" onClick={() => setResult(null)}>
              Send Another Demo Message
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormField label="Your Name" htmlFor="con-name" required error={errors.name}>
              <Input
                id="con-name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                hasError={Boolean(errors.name)}
                placeholder="Enter your full name"
              />
            </FormField>

            <FormField
              label="10-Digit Mobile Number"
              htmlFor="con-mobile"
              required
              error={errors.mobile}
            >
              <Input
                id="con-mobile"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={form.mobile}
                onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                hasError={Boolean(errors.mobile)}
                placeholder="10-digit mobile number"
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormField label="Email Address" htmlFor="con-email" required error={errors.email}>
              <Input
                id="con-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                hasError={Boolean(errors.email)}
                placeholder="you@example.com"
              />
            </FormField>

            <FormField label="Subject" htmlFor="con-subject" required error={errors.subject}>
              <Input
                id="con-subject"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                hasError={Boolean(errors.subject)}
                placeholder="Reason for contacting"
              />
            </FormField>
          </div>

          <FormField
            label="Message"
            htmlFor="con-message"
            required
            hint="Minimum 15 characters"
            error={errors.message}
          >
            <Textarea
              id="con-message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              hasError={Boolean(errors.message)}
              placeholder="Write your message here..."
            />
          </FormField>

          <div className="space-y-1.5">
            <label className="flex items-start gap-2.5 text-xs sm:text-sm text-text-primary cursor-pointer">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                className="mt-1 h-4 w-4 rounded border-border-subtle text-navy-primary focus:ring-gold"
              />
              <span>
                I understand this form is in demo mode and submissions are not currently transmitted to the school office.
              </span>
            </label>
            {errors.consent && (
              <p role="alert" className="text-xs font-medium text-red-700">
                {errors.consent}
              </p>
            )}
          </div>

          {submitError && (
            <p role="alert" className="text-sm font-medium text-red-700">
              {submitError}
            </p>
          )}

          <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
            {isSubmitting ? 'Recording Demo Message...' : 'Send Message (Demo)'}
          </Button>
        </form>
      )}
    </div>
  );
}
