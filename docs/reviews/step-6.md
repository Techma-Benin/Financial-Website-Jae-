# Step 6 · Motion polish, accessibility, performance

**Accepted.**

| Check | Result | Evidence |
|---|---|---|
| Clean checkout | Pass | `npm ci`, lint, typecheck and production build passed from the final staged snapshot. |
| Motion and reduced motion | Pass | Chrome and WebKit verified the 550 ms route fade and 12 px rise. Initial loads and hash changes stay static, and reduced motion bypasses the transition. Standard UI entrances share the specified ease-out. |
| Keyboard and accessibility | Pass | Audited all 14 routes and the custom 404. Verified skip links, headings, alt attributes, language, controls, visible focus, mobile menu, form errors and all eight pinned service links through a delayed image refresh. |
| Contrast | Pass | Strengthened form boundaries. The specified 20% opacity on the Values reveal measured 1.5:1, so it now starts at 65% and keeps the word-by-word blur reveal. |
| Images and metadata | Pass | Added a static 1200 × 630 Open Graph image and favicon. Verified sharing metadata on every route, responsive image sources, WebP/AVIF support and hero-only image preloading. |
| Browser console | Pass | Zero console errors or warnings during the final 14-route Chrome and WebKit audits and desktop and mobile navigation. |

| Route | Desktop Performance | Accessibility | Best Practices | SEO | Mobile Performance |
|---|---:|---:|---:|---:|---:|
| Home | 100 | 100 | 100 | 100 | 100 |
| Services | 100 | 100 | 100 | 100 | 96 |
| Who we are | 100 | 100 | 100 | 100 | 100 |

[Screenshots at 390 and 1440 px](../screens/step-6/).
