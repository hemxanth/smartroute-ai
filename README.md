# SMARTROUTE AI — Landing Page

A responsive, dark premium landing page concept for an AI-powered school transportation platform.

## Stack
- React + TypeScript + Vite
- Tailwind CSS (with custom CSS for the visual system)
- Framer Motion
- Lucide React

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customise the hero video

Open `src/App.tsx` and set `VIDEO_URL` to a licensed MP4 URL you have permission to use. The hero already includes:
- `autoPlay`, `muted`, `loop`, and `playsInline`
- a poster image
- a photographic fallback background and dark readability overlay
- `preload="none"` so the video is not eagerly downloaded

The video is intentionally unset by default so the page works without relying on an unverified third-party video asset. Replace `POSTER` with your own licensed image if desired.

## Important demo disclosures
- The assistant uses simulated sample responses.
- Testimonials are explicitly labelled demo content.
- Pricing labels are illustrative placeholders, not live offers.
- No real GPS, student, driver, fleet, or customer data is connected.
- The contact address uses the reserved `.example` domain and must be replaced before launch.

## Before production
Connect real authentication, route/GPS providers, fleet data, notification services, consent and privacy controls, and a verified contact destination. Add a licensed school-bus road video and optimise it for mobile bandwidth.
