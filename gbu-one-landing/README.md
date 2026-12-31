# GBU One — Landing Page + Backend

Standalone landing page for **GBU One**, made by [Kavirox](https://kavirox.space), with a lightweight Express backend.

## Included

- **Landing Page (`src/landing/`)**:
  - Authentic **GBU One → made by Kavirox** splash screen animation (with Skip & Replay intro)
  - Dawn (light) & Dusk (dark) colour-fade theme with dome-arch transition
  - Desktop-only interactive Three.js 3D smartphone (strictly zero WebGL / Three.js on mobile)
  - Real app screenshots showcase, interactive offline simulator, room-shift alert preview, PYQ podium calculator, scroll-linked dawn-to-dusk campus timeline, 8-school avatar picker, privacy/install steps, SHA-256 verification, FAQ, and single mobile Download bar
  - Contact email: `support@gbuone.space`
- **Backend (`server.ts`)**:
  - `GET /api/health` — server health check
  - `GET /api/config` — app/maker/contact metadata
  - `GET /api/release` — APK version, size, download URL, and SHA-256 checksum
  - `POST /api/contact` — validated, rate-limited contact/correction endpoint (stores submissions in `data/contact-submissions.json` and optionally forwards to `CONTACT_WEBHOOK_URL`)
  - Serves Vite dev middleware in development and `dist/` in production

## Quick Start

```bash
cp .env.example .env
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm start
```


## Unit Tests

```bash
npm test
```

## Branding & Contact

- Made by **Kavirox** (`https://kavirox.space`)
- Support: `support@gbuone.space`
- Not operated by Gautam Buddha University.
