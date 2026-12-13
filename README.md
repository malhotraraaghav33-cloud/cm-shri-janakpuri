# Dr. B. R. Ambedkar CM SHRI School, DESU Colony, Janakpuri — Frontend Portal

Official frontend web application for **Dr. B. R. Ambedkar CM SHRI School**, DESU Colony, Janakpuri, New Delhi – 110058 (Co-educational Delhi Government Senior Secondary School, Classes VI–XII, under the Directorate of Education, Government of NCT of Delhi).

- **School ID:** `1618312`
- **UDISE Code:** `07164100350`
- **Official Instagram:** [https://www.instagram.com/cmshrijanakpuri](https://www.instagram.com/cmshrijanakpuri)

> **Content Verification Policy:** Unverified names, contact details, dates, results, and draft stories are explicitly marked with placeholder/verification badges. Photography slots render labelled architectural placeholders and can be swapped via a single `imagePath` field in the corresponding data file.

---

## Architecture & Admin-Ready Design (Future Supabase Integration)

All page content is decoupled from UI components inside `src/data/` and accessed asynchronously through `src/services/api.ts`. Every service function is annotated with a `// TODO: replace with Supabase` comment so a backend can be wired without rewriting components.

### Data File → Supabase Table Mapping

| Data File (`src/data/`) | Future Supabase Table | Notes / Storage Buckets |
| :--- | :--- | :--- |
| `siteConfig.ts` | `site_settings` | School name, address, IDs, verified phone/email, office timings, Maps embed URL, hero/intro image paths |
| `principal.ts` | `principal_message` | Principal name, designation, portrait path (`media/principal/`), excerpt, full message |
| `notices.ts` | `notices` | Circulars, category (`General`, `Admissions`, `Examinations`, `Holidays`, `Events`, `Academic Updates`), date, pinned flag, PDF URL (`documents/notices/`) |
| `events.ts` | `events` | Upcoming events, date/location, description, image path (`media/events/`) |
| `achievements.ts` | `achievements` | Category (`Robotics & STEM`, `Sports`, `Academics`, `Cultural`, `Competitions`), verification status, image path (`media/achievements/`) |
| `gallery.ts` | `gallery_items` | Photos & video items, category, media URL (`media/gallery/`), caption |
| `facilities.ts` | `facilities` | Campus facilities, highlights, verification status, image path (`media/facilities/`) |
| `academics.ts` | `academic_stages`, `academic_streams`, `academic_calendar`, `academic_resources` | Stages VI–XII, confirmed streams/subjects, session calendar, downloadable PDFs (`documents/academics/`) |
| `admissions.ts` | `admissions_config` | Procedure steps, eligibility notes, downloadable forms (`documents/admissions/`) |
| `faqs.ts` | `faqs` | Question, answer, category, verification status |
| `disclosure.ts` | `disclosure_documents` | 9 statutory disclosure sections, upload status (`Available` / `Pending upload`), signed/public PDF URL (`documents/disclosure/`) |
| `testimonials.ts` | `testimonials` | Verified community feedback |
| `EnquiryForm` (`services/api.ts`) | `admission_enquiries` | Validated admissions enquiries (with server-side honeypot & rate-limiting via Edge Function) |
| `ContactForm` (`services/api.ts`) | `contact_enquiries` | General contact enquiries (with server-side honeypot check) |

### Planned Protected `/admin` Route Group

1. **Authentication**: Enable **Supabase Auth** (email/password + MFA for authorized school administrators). Never use client-side hardcoded credentials.
2. **Row-Level Security (RLS)**:
   - Public `SELECT` on published content tables (`notices`, `events`, `gallery_items`, `disclosure_documents`, etc.).
   - Authenticated admin role `INSERT`/`UPDATE`/`DELETE` policies for content management and `SELECT`/`UPDATE` on `admission_enquiries` and `contact_enquiries`.
3. **Storage Buckets**:
   - `documents` bucket for circular PDFs, syllabus files, admission forms, and Mandatory Public Disclosure certificates.
   - `media` bucket for verified campus photographs, principal portrait, gallery photos, and event banners.
4. **Admin Capabilities Enabled by These Schemas**:
   - Secure administrator login
   - Add, edit, pin, and delete notices & upload circular PDFs
   - Manage school events and academic calendar rows
   - Upload and categorize gallery photos/videos
   - Publish verified student achievements and update facility verification statuses
   - Edit homepage intro, Principal's message, and official contact settings
   - Review and export admission and contact enquiries

---

## Development Scripts

- `npm run dev` — Start Vite development server on port 3000
- `npm run build` — Build production bundle
- `npm run lint` — Run TypeScript type check (`tsc --noEmit`)
