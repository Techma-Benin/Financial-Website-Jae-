# Step 2 · Home page

**Decision: Built. Native Safari verification remains open.**

| Check | Result | Evidence |
|---|---|---|
| Scope, code and copy | Pass | Eight separately ordered sections using the supplied Home, service, FAQ and article data. No app dependency changes or reference assets. All photos use Next Image. The shared refresh behavior and Tailwind loader were corrected for the new sections. |
| Clean checkout | Pass | Lint, typecheck and production build passed. Reviewed the application routes and component source for HTML URLs, reference code, and scoped GSAP cleanup. |
| Visual quality | Pass | Reviewed the section screenshots against the specified typography, gutters, panels, photo separation and light/dark sequence. Photos sit beside or below copy. |
| Desktop motion | Pass in Chrome and WebKit | Verified the headline/media reveal, flip cards, horizontal panels, process line, portrait, stagger, FAQ and magnetic CTA. Native macOS Safari was unavailable on the Linux workstation. |
| Scroll stability | Pass | Pins did not overlap. Reload during the Services pin restored the same 5,717 px scroll position in Chrome and WebKit. Refresh is scheduled after font and image load. |
| Reduced motion | Pass | Both pinned sections revert to normal layouts with content available and no scrub. |
| Responsive and keyboard | Pass | Checked 320, 390, 768, 1024 and 1440 px. At 390 px, sections stack without pinning and tap targets measure at least 44 px. FAQ works by keyboard and opens one answer at a time. |
| Desktop Lighthouse | Pass | Home scored 100 Performance and 100 Accessibility in the production build. |

| Section | 1440 px | 390 px |
|---|---|---|
| Hero | [Desktop](../screens/step-2/hero-1440.png) | [Mobile](../screens/step-2/hero-390.png) |
| Expertise | [Desktop](../screens/step-2/expertise-1440.png) | [Mobile](../screens/step-2/expertise-390.png) |
| Services | [Desktop](../screens/step-2/services-1440.png) | [Mobile](../screens/step-2/services-390.png) |
| How we work | [Desktop](../screens/step-2/how-we-work-1440.png) | [Mobile](../screens/step-2/how-we-work-390.png) |
| Meet Jae | [Desktop](../screens/step-2/meet-jae-1440.png) | [Mobile](../screens/step-2/meet-jae-390.png) |
| Insights | [Desktop](../screens/step-2/insights-1440.png) | [Mobile](../screens/step-2/insights-390.png) |
| FAQ | [Desktop](../screens/step-2/faq-1440.png) | [Mobile](../screens/step-2/faq-390.png) |
| Say hello | [Desktop](../screens/step-2/say-hello-band-1440.png) | [Mobile](../screens/step-2/say-hello-band-390.png) |
