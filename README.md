# Dr. Sawaria — Pediatric & Newborn Clinic Website

Ground-up Next.js (App Router) redesign for **Dr. Namish Sawaria's** pediatric practice in Thane West (`drsawaria.com`), built around two independent clinic locations:

1. **Rosa Manhattan** — Office 1, 1st Floor, Near Hiranandani Estate, Waghbil, Thane West 400607
2. **Cosmos Regency** — Shop 16, Waghbil, Thane West

---

## Tech Stack

- **Framework:** Next.js (App Router) + React + TypeScript
- **Styling:** Tailwind CSS v4 with custom brand CSS variables
- **Typography:** `DM Serif Display` + `DM Sans` via `next/font/google`
- **Icons & Motion:** `lucide-react`, `framer-motion`
- **Forms & Validation:** `react-hook-form`, `zod`, `@hookform/resolvers`

---

## Architecture & Centralized Data

All factual business details are centralized in `src/lib/` rather than hardcoded across components:

```text
src/
  app/                 # App Router pages, layout, global CSS tokens
  components/
    layout/            # Navigation, mobile menu, footer (Phase 3)
    home/              # Homepage sections (Phase 4)
    common/            # Design system primitives & inquiry form (Phase 3/6)
  lib/
    types.ts           # TypeScript interfaces for doctor, clinics, specialities, FAQs
    config.ts          # Domain, phones, WhatsApp, navigation links
    doctor.ts          # Verified credentials & experience
    clinics.ts         # Independent Rosa Manhattan & Cosmos Regency clinic records
    specialities.ts    # Verified clinical focus areas & pending items
    faqs.ts            # Common parent questions
    seo.ts             # Metadata & Schema.org JSON-LD helpers
public/
  images/              # Organized brand, doctor, clinic, and placeholder imagery
```

---

## Design Tokens

| Token | Value | Role |
| :--- | :--- | :--- |
| Primary | `#234B43` | Deep forest green |
| Secondary | `#A9BDAF` | Muted sage |
| Background | `#F8F7F2` | Warm ivory |
| Surface | `#FFFFFF` | Card and form surface |
| Text | `#252D2A` | Dark charcoal |
| Muted Text | `#69766F` | Muted grey-green |
| Accent | `#C98E76` | Soft muted terracotta |

---

## Local Development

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
4. Verify production build and linting:
   ```bash
   npm run lint
   npx tsc --noEmit
   npm run build
   ```

---

## Current Status

- **Phase 1:** Research, content inventory, and architecture planning complete.
- **Phase 2:** Next.js initialization, dependencies, typography, design tokens, and centralized data modules complete (temporary status homepage active).
- **Next:** Phase 3 (Design System & Core Layout) followed by Homepage and inner pages.
