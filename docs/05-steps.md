# 05 · Build steps

One agent session per step. Each step ends with: `npm run lint && npm run typecheck && npm run build` passing, a commit `step N: <title>`, the README status table updated, and a short report.

**Priority today:** Steps 1, 2 and 7 give Masdouk a link to send Jae. Steps 3–6 follow.

---

## Step 1 · Scaffold, design tokens, layout shell, all routes

**Build**
1. Create the Next.js app at the repo root (keep `docs/`, `AGENTS.md`, `CLAUDE.md`, `README.md`):
   `npx create-next-app@latest . --ts --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-npm` (answer "no" to Turbopack questions if asked only if it breaks the build).
2. Install: `gsap @gsap/react motion lenis lucide-react @radix-ui/react-accordion @radix-ui/react-dialog zod clsx tailwind-merge`. Dev: `prettier`.
3. Bring assets from branch `design/premiere-vitrine`:
   ```sh
   git checkout design/premiere-vitrine -- src/assets
   mkdir -p public/fonts public/images public/icons
   mv src/assets/fonts/* public/fonts/ && mv src/assets/photos/* public/images/ && mv src/assets/icons/* public/icons/
   rm -rf src
   ```
   (Use `app/fonts/` instead of `public/fonts/` if `next/font/local` needs it.) Create `docs/assets-credits.md` listing the photos as "from previous build, credits in branch design/premiere-vitrine docs/sources.md".
4. Tokens and type scale from `docs/03-design-system.md` in `app/globals.css`. Fonts via `next/font/local`.
5. `lib/gsap.ts`, `components/motion/SmoothScroll.tsx` (Lenis + ScrollTrigger sync, off for reduced motion), `useReducedMotion.ts`, `Reveal.tsx` (fade/rise on enter, generic).
6. `Header` (spec M1, mobile menu with Radix Dialog), `Footer` (content from `site.ts`), `Container`, `Button`, `Eyebrow`, `Accordion` (Radix + Motion, spec M8).
7. Every route in `docs/02-architecture.md` exists with a `PageHero` (eyebrow + headline + intro from `04-content.md`) and correct `metadata`. `/client*` pages `noindex`. `not-found.tsx` done. `sitemap.ts` and `robots.ts`.
8. Content files `content/*.ts` created with **all** text from `04-content.md` (typed objects), even for pages built later.

**Acceptance**
- `npm run build` lists every route as static (○), none ending in `.html`.
- Header/footer on all pages; nav links work; mobile menu opens, closes with Escape, traps focus.
- No horizontal scroll at 320, 390, 768, 1440 px.
- No Primefold/Scrolltide code or assets anywhere (`grep -ri "primefold\|scrolltide\|framer" app components` returns nothing).

---

## Step 2 · Home page

**Build** the 8 home sections in `components/sections/`, ordered in `app/page.tsx`, with content from `content/home.ts`, `services.ts`, `faq.ts`, insights (use 3 placeholder cards from `content/insights` frontmatter if MDX isn't set up yet).
1. `Hero` (M2)
2. `ExpertiseFlipCards` (M3), dark section
3. `ServicesScroll` (M4)
4. `HowWeWork` (M5)
5. `MeetJae` (M6)
6. `InsightsRow` (M7)
7. `Faq` (M8)
8. `SayHelloBand` (M9)

**Acceptance**
- Each motion spec works on desktop Chrome and Safari; reduced-motion fallback verified (DevTools > Rendering > emulate `prefers-reduced-motion`).
- Pinned sections (M3, M4) don't overlap or jump; refreshing mid-page keeps positions correct (`ScrollTrigger.refresh()` after fonts/images load).
- Mobile (390 px): no pin, stacked layouts, everything readable, tap targets ≥ 44 px.
- Text never sits on the main subject of a photo.
- Lighthouse desktop on `/`: Performance ≥ 85, Accessibility ≥ 95.
- Screenshots of each section at 1440 and 390 px attached to the report (save in `docs/screens/step-2/`).

---

## Step 3 · Services, Who we are, Say hello

**Build**
- `/services`: `PageHero`, `ServiceList` (M10 hover list + "+" details with Covers / For / You get, anchor per slug, opening the matching item when the URL has a hash), "How we're paid", FAQ subset, `SayHelloBand`.
- `/who-we-are`: hero, Jae's story (portrait + text, M6), `Values` (M11), `TeamOrbit` (simple SVG/CSS diagram, client centre, Jae lead, 4 specialists; gentle rotation or line-draw on enter), `SayHelloBand`.
- `/say-hello`: two-column layout, `ContactForm` with chips, Zod validation, server action in `app/say-hello/actions.ts`. If `RESEND_API_KEY` and `CONTACT_TO` env vars exist, send the email; otherwise log the submission server-side and still show success. Add `.env.example`.

**Acceptance**
- `/services#tax-planning` opens and scrolls to Tax planning.
- Form: required-field errors are announced to screen readers; success and error states shown; works without JS (progressive enhancement through the server action).
- Same viewport and reduced-motion checks as Step 2.

---

## Step 4 · Insights, GH2 EDGE, legal pages, 404

**Build**
- MDX set-up; write the 3 articles per `04-content.md`; `/insights` with featured card + filter chips (client-side filter); `/insights/[slug]` with title, meta, image, prose styles (`@tailwindcss/typography` allowed), related articles, `SayHelloBand`.
- `/gh2-edge` per content, with a bold full-bleed hero (dark, animated gradient or slow video), "+" items and notify form (reuses the Step 3 server action).
- `/legal/[doc]` with table of contents, three docs.
- Final 404 design.
- Home `InsightsRow` now reads real MDX.

**Acceptance**
- All article URLs prerendered; `sitemap.xml` lists every public page and article, not `/client*`.

---

## Step 5 · Client site mock-up

**Build** `/client` and `/client/dashboard` per `04-content.md`, with the "Preview: for review only" badge, mock data from `content/portal.ts`, local-only drag-and-drop list, disabled Stripe/PayPal buttons with tooltip. Use the same design system; dashboard layout = sidebar + card grid; mobile = bottom tab bar or collapsible sidebar.

**Acceptance**
- No real auth, no network calls, no file leaves the browser.
- `noindex` on both pages; "Client login" in the header leads here.

---

## Step 6 · Motion polish, accessibility, performance

**Build**
- Page transition (M12). Tune all easing/durations for consistency (one `ease-out`, durations 0.4–0.9 s).
- Audit: keyboard path through every page, visible focus, alt texts, heading order, colour contrast AA, `lang="en"`.
- Images: correct `sizes`, AVIF/WebP, hero `priority`; videos with poster and `preload="metadata"`.
- Open Graph image (static) and favicon.

**Acceptance**
- Lighthouse desktop ≥ 90 Performance and ≥ 95 Accessibility/Best practices/SEO on `/`, `/services`, `/who-we-are`. Mobile Performance ≥ 75.
- Zero console errors or hydration warnings.

---

## Step 7 · Deploy a preview link

**Build**
- Deploy to a host that gives a shareable URL: **Vercel** (free, Next.js native) by default, or Replit if the team prefers. Ask the user before connecting any account or pushing.
- Add `X-Robots-Tag: noindex` for the preview (or `robots.ts` disallow all when `PREVIEW=true`).
- Write `docs/deploy.md` with the URL and the steps to redeploy.

**Acceptance**
- Every route returns 200 on the preview URL; an unknown route returns a real 404.
- The link is sent to the user, with the list of placeholders and "claims to confirm" from `04-content.md`.

---

## Later (not in this delivery)

Real client portal: authentication, private document storage, uploads with virus/size checks, Stripe and PayPal payments with webhooks, and an admin view for Jae. Needs Jae's rules and a separate scope.
