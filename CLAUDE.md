# Taif Aura (الطائف أورا)

Arabic (RTL) scrollytelling site for a themed entertainment destination. Home = 850vh scroll journey driving a Three.js camera; plus Investors and Booking pages (hash routing: `#/`, `#/investors`, `#/booking`).

## Stack
- Vite 8 + React 19 + TypeScript, Tailwind CSS 4 (`@tailwindcss/vite`)
- Three.js (3D city journey), GSAP + ScrollTrigger, Lenis (smooth scroll), motion, lucide-react
- Smooth scroll: Lenis is created in `src/App.tsx`, driven by `gsap.ticker`, and forwards scroll to `ScrollTrigger.update`. Disabled under `prefers-reduced-motion`.
- Commands: `npm run dev` (port 3000), `npm run build`, `npm run lint` (tsc)
- `my-site/` is an unrelated Vite scaffold; ignore it. `.env.example` / Gemini key are AI Studio leftovers and unused in `src`.

## Structure
- `index.html`: `lang="ar" dir="rtl"`, Google Fonts, body classes
- `src/main.tsx`: entry; `src/App.tsx`: routing, Lenis/GSAP, scroll progress, chapter navigation
- `src/index.css`: design tokens and utilities (`neon-heading`, `neon-accent-text`, `pill-btn`, `aura-glass(-strong)`, `aura-underline-input`)
- `src/components/`: OpeningGlow, CustomCursor, Navbar, IntroLightReveal, CityJourneyCanvas, RideProgressIndicator, JourneyChaptersOverlay, WristbandSequence, ZoneModal, Footer
- `src/pages/`: BookingPage, InvestorsPage
- `src/data/taifAuraContent.ts`: all copy and content; `src/utils/ambientSound.ts`: audio

## Colors (CSS vars in `src/index.css`)
- `--bg-deep-night` #1A1033 (background)
- `--color-royal-purple` #4B2A8F
- `--color-vivid-violet` #7C4DFF
- `--color-lavender` #B79CFF
- `--color-soft-lavender` #DCCEFF
- `--color-pale-lilac` #F3EEFF (text)
- `--color-accent-glow` #D17BFF (neon accent)
- Strictly lavender/purple nighttime palette; don't introduce other hues.

## Fonts
- Whole site uses Almarai 300/400/700/800 (loaded in `index.html`).
- `--font-display` (headings h1–h3, weight 800), `--font-body`, `--font-en` (`.font-en`, Latin text) all point to Almarai.

## Rules
- Don't change the visual design unless asked.
- Scroll progress derives from `window.scrollY` against `scrollTrackRef` height; chapter positions are in `CHAPTER_SCROLL_FRACTIONS` (App.tsx).
