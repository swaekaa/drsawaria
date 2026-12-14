# Dr. Sawaria — Pediatric & Newborn Clinic Website

Production-ready Next.js (App Router) redesign for **Dr. Namish Sawaria's** pediatric practice in Thane West (`drsawaria.com`), built around two independent clinic locations:

1. **Rosa Manhattan** — Office 1, 1st Floor, Near Hiranandani Estate, Waghbil, Thane West 400607
2. **Cosmos Regency** — Shop 16, Waghbil, Thane West

---

## Tech Stack

- **Framework:** Next.js `16.5.1` (App Router) + React `19` + TypeScript
- **Styling:** Tailwind CSS v4 with custom brand CSS variables
- **Typography:** `DM Serif Display` + `DM Sans` via `next/font/google`
- **Icons & Motion:** `lucide-react`, `framer-motion` (`reducedMotion="user"`)
- **Forms & Validation:** `react-hook-form`, `zod`, `@hookform/resolvers`

---

## Architecture & Centralized Data

All factual business details are centralized in `src/lib/` rather than hardcoded across components:

```text
src/
  app/
    page.tsx                   # Editorial homepage (10 sections + JSON-LD)
    about/page.tsx             # Dr. Namish Sawaria profile & Rosa Manhattan gallery
    specialities/
      page.tsx                 # Verified pediatric specialities overview
      [slug]/page.tsx          # Dedicated static speciality pages
    clinics/page.tsx           # Two independent Thane West clinic locations
    contact/page.tsx           # Appointment inquiry form + phone/WhatsApp panel
    privacy-policy/page.tsx    # Privacy policy & medical disclaimer
    api/inquiries/route.ts     # Server-side Zod validation & WhatsApp inquiry builder
    sitemap.ts                 # Dynamic XML sitemap
    robots.ts                  # Robots directives
    opengraph-image.tsx        # Dynamic 1200x630 Open Graph preview image
  components/
    layout/                    # Navbar, MobileMenu, Footer
    home/                      # Hero, TrustSection, Introduction, Specialities,
                               # WhyChooseUs, DoctorProfile, ClinicLocations,
                               # Testimonials, FAQ, FinalCTA
    common/                    # Container, Section, Typography, Button, Badge,
                               # ClinicCard, AppointmentForm, ImageSlot, JsonLd,
                               # Breadcrumbs, Reveal, MotionProvider
  lib/
    types.ts                   # Shared TypeScript interfaces
    config.ts                  # Domain, phones, WhatsApp, email, navigation
    doctor.ts                  # Verified credentials & experience
    clinics.ts                 # Rosa Manhattan & Cosmos Regency clinic records
    specialities.ts            # Verified clinical focus areas
    testimonials.ts            # Gated behind permissionConfirmed flag
    faqs.ts                    # Parent FAQ entries
    validation.ts              # Zod appointment inquiry schema
    seo.ts                     # Metadata & Schema.org JSON-LD builders
public/
  images/
    doctor/                    # Dr. Namish Sawaria portrait
    clinics/                   # Verified Rosa Manhattan interior photographs
```

---

## Local Development & Verification

1. Copy the environment template:
   ```bash
   cp .env.example .env.local
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Run quality checks:
   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build
   ```

---

## Vercel Deployment & `drsawaria.com` Setup

1. Import `https://github.com/swaekaa/drsawaria` in **Vercel** (Framework Preset: **Next.js**).
2. Configure environment variables in Vercel Project Settings (matching `.env.example`):
   - `NEXT_PUBLIC_SITE_URL=https://drsawaria.com`
   - `NEXT_PUBLIC_PRIMARY_PHONE=+91 9321075099`
   - `NEXT_PUBLIC_SECONDARY_PHONE=022-46197032`
   - `NEXT_PUBLIC_WHATSAPP_NUMBER=919321075099`
   - `NEXT_PUBLIC_CLINIC_EMAIL` *(optional — set once clinic email is confirmed)*
3. Deploy the `main` branch.
4. In **Project Settings → Domains**, add `drsawaria.com` and `www.drsawaria.com` (redirect `www` → apex `drsawaria.com`) and point DNS records (`A` / `CNAME`) per Vercel's domain verification prompt.

---

## Pre-Launch Verification Checklist (Pending Owner Confirmation)

Items explicitly flagged in `src/lib/` until confirmed by Dr. Sawaria:

- [ ] Confirm official brand name (`Dr. Sawaria's Clinic` vs `Dr. Sawaria's Child & Newborn Clinic`) in `src/lib/config.ts`.
- [ ] Confirm clinic-specific phone assignment & official clinic email address in `src/lib/config.ts` / Vercel env vars.
- [ ] Confirm Sunday status for Rosa Manhattan and full PIN code + Google Maps URL for Cosmos Regency in `src/lib/clinics.ts`.
- [ ] Provide authentic Cosmos Regency clinic photographs (`public/images/clinics/`).
- [ ] Confirm whether to publish `Growth & Development Monitoring`, `Nutritional Guidance`, and `Adolescent Healthcare` in `src/lib/specialities.ts`.
- [ ] Confirm permission & review source to enable `permissionConfirmed: true` in `src/lib/testimonials.ts`.
