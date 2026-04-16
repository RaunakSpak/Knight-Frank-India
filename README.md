# Knight Frank India Luxury Real Estate Demo

A cinematic luxury real estate experience built with Next.js, Tailwind CSS, TypeScript, and Framer Motion.

This project reimagines a premium property discovery journey with a polished landing page, curated listing cards, a two-step recommendation flow, and statically generated property detail pages.

## Highlights

- Editorial-style homepage with hero, trust, services, and market insight sections
- Curated luxury property grid powered by local property data
- Interactive recommendation flow based on location, budget, and property type
- Dynamic property detail pages generated from local data
- Motion-led UI transitions using Framer Motion
- Responsive layout optimized for desktop and mobile

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion

## Project Structure

```text
app/
  layout.tsx
  page.tsx
  properties/[slug]/page.tsx
components/
  Hero.tsx
  PropertyGrid.tsx
  RecommendationFlow.tsx
  ...
data/
  properties.ts
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Available Scripts

```bash
npm run dev
```

Runs the app in development mode.

```bash
npm run build
```

Creates a production build.

```bash
npm run start
```

Starts the production server after building.

```bash
npm run lint
```

Runs the Next.js lint command.

## Data Model

Property content is currently stored in [`data/properties.ts`](./data/properties.ts). Each entry includes:

- slug
- title
- price
- location and region
- property type and budget band
- cover image and gallery images
- summary, features, and advisor note

This makes it easy to swap the demo dataset for API-backed content later.

## Images

Remote images are loaded from Unsplash and allowed through [`next.config.ts`](./next.config.ts).

## Notes

- This project is a front-end demo and does not yet include a backend or CMS
- The recommendation flow uses local scoring logic in the client for a fast prototype experience
- Property pages are generated from local data via `generateStaticParams`

## Future Improvements

- Connect listings to a CMS or property API
- Add advanced filtering and search
- Capture leads with form handling and validation
- Add analytics and conversion tracking
- Add tests for core user flows

## License

This repository is for demo and portfolio use unless you choose to add a different license.
