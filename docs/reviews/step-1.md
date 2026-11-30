# Step 1 · Scaffold, design tokens, layout shell, all routes

**Decision: Accept.**

| Check | Result | Evidence |
|---|---|---|
| Step scope and report | Pass | Added the Next.js scaffold, design tokens, reusable layout and UI, motion primitives, route heroes, typed content, and asset credits. Full page bodies follow their scheduled steps. |
| Clean checkout | Pass | `npm ci --offline --no-audit`, `npm run lint`, `npm run typecheck` and `npm run build` passed in an isolated copy. |
| Routes | Pass | The build prerendered all 14 page URLs, sitemap and robots. The six parameterized article and legal pages use the approved `●` SSG marker. An unknown URL returned HTTP 404 with the custom page. No route uses `.html`. |
| Reference sources | Pass | Audited tracked application source and assets. Stock photos, fonts and icons have credits and licenses. |
| Dependencies | Pass | The framework and Tailwind dependencies come from the requested scaffold. The remaining direct dependencies are listed in Step 1. |
| Copy and content | Pass | Page copy is in typed `content/` objects. Hero fields with no supplied copy were omitted as approved. |
| Client and GSAP boundaries | Pass | Motion and interaction run in scoped client components. GSAP contexts and scroll listeners are cleaned up. |
| Type, spacing, alignment and visual quality | Pass | One container and gutter system, paper and night color tokens, Instrument Sans and Newsreader accents where supplied. Reviewed home at 390 and 1440 px against the supplied references. Section photos start in Step 2. |
| Motion and reduced motion | Pass | Header and menu implement M1. Accordion and scroll primitives are available for Step 2. The reduced-motion preference disables automatic header hiding and Lenis. Section pinning starts in Step 2. |
| Responsive widths | Pass | Chrome checked all 14 page URLs at 320, 390, 768, 1024 and 1440 px. No horizontal overflow. |
| Keyboard and accessibility | Pass | Mobile menu opened by Enter, trapped Tab focus, closed with Escape, returned focus, and navigated to Services. Shared layout has a skip link, visible focus, named navigation and one main heading per route. |
| Lighthouse | N/A | Step 1 has no score threshold. |

Screenshots: [390 px](../screens/step-1/home-390.webp) · [1440 px](../screens/step-1/home-1440.webp).
