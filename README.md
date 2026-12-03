# MRH Global Travel — Frontend Website

Corporate travel agency, international consultancy, and Bangladesh domestic tourism web application built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **React Hook Form**, and **Zod**.

> **Tagline:** *"Guiding your journey, building your dreams."*

## Features

- **International Travel & Consultancy:** Dedicated pages for Hajj & Umrah, Student Consultancy, Visit Visa, Work Visa, Air Ticketing (inquiry-based), and Worldwide Visa Processing.
- **Destination Directory & Blog:** Filterable international destinations, travel blog with search/categories/pagination, searchable categorized FAQs, and legal placeholder pages.
- **Bangladesh Domestic Tourism (`/bangladesh-tours`):**
  - 16 Bangladesh tourist destinations with dedicated guide pages (`/bangladesh-tours/[slug]`).
  - Interactive Bangladesh destination map with clickable markers.
  - Filterable domestic tour package directory (`/domestic-packages`) and detailed itinerary pages (`/domestic-packages/[slug]`).
  - Inquiry-based domestic tour booking form (`/domestic-tours/book`) with dynamic demo price calculation and pre-filled WhatsApp contact integration.
  - Frontend Admin Dashboard UI (`/admin/domestic-tourism`) for managing destinations, packages, booking inquiries, status updates, and CSV exports.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build the production bundle
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint checks

## Media & Branding Configuration

- Company contact details and navigation are centralized in `src/config/site.ts`.
- Image URLs and logo placeholder settings are centralized in `src/config/images.ts` (see `public/assets/README.md` for local asset folder conventions).
