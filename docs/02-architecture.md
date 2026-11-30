# 02 · Architecture

## Stack (all free)

| Need | Choice | Notes |
|---|---|---|
| Framework | **Next.js 15+ App Router**, React 19, TypeScript strict | Static rendering for every marketing page |
| Styling | **Tailwind CSS 4** | Tokens defined once in `app/globals.css` with `@theme` |
| Scroll animation | **GSAP 3** + ScrollTrigger + SplitText, via `@gsap/react` (`useGSAP`) | All GSAP plugins are free since 2025 |
| UI animation | **Motion** (`motion/react`) | Hovers, accordions, layout, page transitions |
| Smooth scroll | **Lenis** (`lenis/react`) | Synced with ScrollTrigger (see below) |
| Primitives | **Radix UI** (Accordion, Dialog, NavigationMenu) or shadcn/ui | Accessible "+" panels and mobile menu |
| Icons | **lucide-react** | |
| Fonts | `next/font/local` with the existing Instrument Sans + Newsreader files | |
| Articles | MDX via `@next/mdx` or `next-mdx-remote` | Files in `content/insights/` |
| Forms | Server Action + Zod; email via Resend (free tier) | Until an inbox is confirmed, log submissions and show success |
| Lint/format | ESLint (next config) + Prettier | |

Do not add other dependencies without asking.

## Folder structure

```
app/
  layout.tsx               <html>, fonts, <SmoothScroll>, <Header>, <Footer>
  globals.css              Tailwind + design tokens
  page.tsx                 Home: imports and orders section components only
  services/page.tsx
  who-we-are/page.tsx
  insights/page.tsx
  insights/[slug]/page.tsx generateStaticParams from content/insights
  gh2-edge/page.tsx
  say-hello/page.tsx
  say-hello/actions.ts     server action for the form
  client/page.tsx          portal mock-up: login
  client/dashboard/page.tsx portal mock-up: dashboard
  legal/[doc]/page.tsx     privacy | disclosures | terms
  not-found.tsx
  sitemap.ts, robots.ts
components/
  layout/   Header.tsx, MobileMenu.tsx, Footer.tsx, Container.tsx
  sections/ Hero.tsx, ExpertiseFlipCards.tsx, ServicesScroll.tsx, HowWeWork.tsx,
            MeetJae.tsx, InsightsRow.tsx, Faq.tsx, SayHelloBand.tsx,
            PageHero.tsx, ServiceList.tsx, Values.tsx, TeamOrbit.tsx, ContactForm.tsx
  ui/       Button.tsx, Accordion.tsx, Card.tsx, Badge.tsx, Eyebrow.tsx
  motion/   SmoothScroll.tsx, Reveal.tsx, SplitHeadline.tsx, PinSection.tsx, useReducedMotion.ts
content/
  site.ts        firm name, nav, footer, contact, disclosure text
  home.ts        hero, expertise cards, how-we-work, meet-jae, say-hello band
  services.ts    the catalogue (used by home ServicesScroll AND /services)
  faq.ts
  about.ts
  gh2-edge.ts
  legal.ts
  portal.ts      mock data for the client site
  insights/*.mdx
lib/
  gsap.ts        registers ScrollTrigger + SplitText once, client-only
public/
  fonts/ images/ video/
docs/            this plan
```

## Routing

| URL | File | Notes |
|---|---|---|
| `/` | `app/page.tsx` | |
| `/services` | `app/services/page.tsx` | Each service has an anchor: `/services#tax-planning` |
| `/gh2-edge` | `app/gh2-edge/page.tsx` | |
| `/insights` | `app/insights/page.tsx` | |
| `/insights/[slug]` | `app/insights/[slug]/page.tsx` | Static params |
| `/who-we-are` | `app/who-we-are/page.tsx` | |
| `/say-hello` | `app/say-hello/page.tsx` | |
| `/client` | `app/client/page.tsx` | Mock-up, `noindex` |
| `/client/dashboard` | `app/client/dashboard/page.tsx` | Mock-up, `noindex` |
| `/legal/privacy`, `/legal/disclosures`, `/legal/terms` | `app/legal/[doc]/page.tsx` | |

All links use `next/link`. No `.html` anywhere. `trailingSlash: false`.

## Conventions

- Server Components by default. Add `'use client'` only to components that animate or hold state; keep them small.
- Every animated section: wrap GSAP code in `useGSAP(() => {...}, { scope: ref })` so it cleans up on unmount; use `gsap.matchMedia()` with `(prefers-reduced-motion: no-preference)` and `(min-width: 768px)` conditions.
- Lenis + ScrollTrigger sync in `SmoothScroll.tsx`: `lenis.on('scroll', ScrollTrigger.update)`, drive Lenis from `gsap.ticker`, `gsap.ticker.lagSmoothing(0)`. Disable Lenis when reduced motion is on.
- Images with `next/image`, explicit sizes, `priority` only on the hero.
- Metadata (`title`, `description`, Open Graph) set per page with `export const metadata`.
- Components take content as props or import it from `content/`; no copy inside JSX.
- Home sections are listed in one array in `app/page.tsx` so they can be reordered or removed in one line.

## Scripts (package.json)

`dev`, `build`, `start`, `lint`, `typecheck` (`tsc --noEmit`), `format`.
