# 06 · Review checklist

The reviewer runs this for every step before it is accepted. A step passes only if every applicable line passes. Write the result in `docs/reviews/step-N.md` (pass/fail per line, with notes and screenshots).

## Scope
- [ ] Only the files needed for this step changed (`git diff --stat` against the previous step).
- [ ] Nothing from a later step was started.
- [ ] The agent's report matches what is actually in the code.

## Build and code
- [ ] `npm ci && npm run lint && npm run typecheck && npm run build` pass from a clean checkout.
- [ ] Every route is a folder with `page.tsx`; no `.html` URLs; no raw HTML in `public/`.
- [ ] No copied code or assets from Primefold, Scrolltide or the reference sites (`grep -ri "primefold\|scrolltide\|framerusercontent" .` outside `docs/` is empty).
- [ ] No new dependency outside `docs/02-architecture.md` without approval; third-party component sources credited in a file comment.
- [ ] Copy matches `docs/04-content.md`; no invented stats, awards, credentials or claims.
- [ ] Content lives in `content/`, not inside JSX.
- [ ] `'use client'` used only where needed; GSAP inside `useGSAP` with scope; no leaked ScrollTriggers on route change.

## Visual quality (compare side by side with primefold.ai and datalign.com)
- [ ] Spacing, type scale and colours follow `docs/03-design-system.md`.
- [ ] Alignment is consistent: one container width, consistent gutters, nothing off-grid.
- [ ] Headlines use the sans + one serif italic word pattern.
- [ ] Photos are sharp, well cropped, and text never covers the main subject.
- [ ] The section feels as polished as the references. If not, list the 3 most visible gaps.

## Motion
- [ ] Each section has the motion from its spec, smooth at 60 fps (DevTools Performance, no long tasks during scroll).
- [ ] Pinned sections don't jump, overlap or leave blank space; correct after resize and refresh.
- [ ] `prefers-reduced-motion` fallback works for every effect.
- [ ] Mobile: no pinning, no horizontal track, layout stacked.

## Responsive and accessibility
- [ ] No horizontal scroll at 320, 390, 768, 1024, 1440 px.
- [ ] Keyboard: every link, button, accordion, menu and form reachable and usable; focus visible.
- [ ] Headings in order; images have alt text; contrast AA; form errors announced.
- [ ] Lighthouse scores meet the step's targets.

## Decision
- **Accept**: update README status to "Done".
- **Changes needed**: list them as numbered items the same agent can fix in one pass.
