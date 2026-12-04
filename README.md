# ආසිරි වෙද මැදුර · Asiri Weda Medura

Single-page portfolio website for **Asiri Weda Medura**, an Ayurvedic medical centre in Kanadarawa, Medawachchiya, Sri Lanka.

Built with **Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · lucide-react**. Fully static, with no database, backend or required environment variables.

## Run locally

Requires Node.js ≥ 20.9.

```bash
npm install
npm run dev          # http://localhost:3000
```

## Production build

```bash
npm run build
npm start            # serves the production build on http://localhost:3000
```

## Deploy to Vercel

1. Push this `Asiri` folder to a GitHub/GitLab/Bitbucket repository. `.gitignore` already excludes `node_modules`, `.next` and env files.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel auto-detects **Next.js**. Keep the defaults:
   - Build command `next build`, output handled automatically
   - Root directory: the folder containing `package.json` (set it if the repo root is a parent folder)
4. Click **Deploy**. No environment variables are required.
5. *(Optional)* After adding a custom domain, set `NEXT_PUBLIC_SITE_URL` (see `.env.example`) and redeploy, so canonical, sitemap and Open Graph URLs use that domain. Without it, Vercel's production URL is used automatically.

Or use the CLI: `npx vercel` (preview) and then `npx vercel --prod`.

## Project structure

```
Asiri/
├─ assets/                     Original supplied brand assets (untouched)
│  └─ asiri logo.png
├─ app/
│  ├─ layout.tsx               Fonts, SEO metadata, first-visit intro boot script
│  ├─ page.tsx                 Section composition + LocalBusiness JSON-LD
│  ├─ globals.css              Brand tokens, animations, intro & reveal styles
│  ├─ icon.png, apple-icon.png Favicons (generated)
│  ├─ sitemap.ts, robots.ts
│  └─ not-found.tsx
├─ components/                 Hero, About, Services, Doctor, Products, Gallery, Contact, Footer,
│                              Navbar (client), IntroScreen, RevealObserver (client), botanical SVGs
├─ lib/
│  ├─ site.ts                  ★ All business content, phone numbers, photo paths
│  └─ credits.ts               Photo attribution list (shown in footer)
├─ public/
│  ├─ assets/{logo,hero,about,treatments,products,gallery}/
│  └─ og-image.jpg
├─ scripts/prepare-assets.mjs  Regenerates logo variants, favicons and OG image from assets/
├─ scripts/prepare-fonts.mjs   Subsets the Sinhala .ttf fonts in assets/ to WOFF2 in app/fonts/
└─ ATTRIBUTION.md              Image sources and licences
```

## Editing content

Everything editable lives in **`lib/site.ts`**: business name, location, doctor details, phone/WhatsApp numbers, services and photo paths.

- **Doctor photo:** add a portrait (about 1200×1500) at `public/assets/doctor/…webp` and set `doctor.photo` in `lib/site.ts`.
- **Real photos of the centre:** drop them into `public/assets/<section>/`, update `photos` in `lib/site.ts`, and remove replaced entries from `lib/credits.ts` and `ATTRIBUTION.md`.
- **Logo changes:** replace `assets/asiri logo.png` and run `npm run assets`.
- **Font changes:** replace a `.ttf` in `assets/`, run `npm run fonts`, and adjust the `localFont` setup in `app/layout.tsx` if needed.

## Design notes

- Palette: Deep Forest `#132A13` (primary), Sage `#91A85C` (secondary), Ivory `#F7F6EF`, White, Muted Sage `#DCE4CC`, Text `#202B20`. A darker sage (`#5A6D2C`) is used only for small text on light backgrounds, to meet contrast requirements. No gold anywhere.
- Fonts: the client-supplied Sinhala Unicode fonts are subset to WOFF2 by `npm run fonts` and loaded with `next/font/local`. Body text uses **Malithi Uni**, headings use **Ganganee Uni**, and light display lines use **Abhaya Uni**. Each font has only a Regular weight, so Ganganee is registered as the bold face (weights 600–900) and the browser never fakes bold. English text uses Playfair Display and Inter (Google Fonts, self-hosted).
- The intro screen runs once per browser session, is pure CSS (it cannot block the page) and is skipped for visitors who prefer reduced motion.
- Scroll-reveal animations only start once JavaScript has loaded, so content stays visible without JS.
