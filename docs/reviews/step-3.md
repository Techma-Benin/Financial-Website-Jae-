# Step 3 · Services, Who we are, Say hello

**Decision: Accept.**

| Check | Result | Evidence |
|---|---|---|
| Scope, routing, copy, dependency allowlist | Pass | Completed the three scheduled routes with shared layout, exact supplied copy, original motion and the listed dependencies. |
| Clean checkout | Pass | `npm ci`, lint, typecheck and production build passed from a staged snapshot. All three pages remain prerendered. |
| Services deep link | Pass | Direct and client-side navigation to `/services#tax-planning` opened Tax planning and scrolled to its heading. Live hash change, keyboard selection, single-open rows, hover previews and reduced-motion behavior verified. |
| Contact validation | Pass | Chrome and WebKit verified required fields, linked field errors and an announced error summary. Submissions work with JavaScript enabled and disabled. |
| Contact outcomes | Pass | Synthetic submissions showed the exact success copy and reached the local log. An intercepted Resend rejection showed the exact delivery-error copy. No external email was sent. |
| Visual quality, accessibility and motion | Pass | Reused the type scale, gutters, focus styles, photos and CTA band. Verified the responsive team diagram and static reduced-motion layouts. |
| Viewports | Pass | No horizontal overflow at 320, 390, 768, 1024 or 1440 px in Chrome and WebKit. |
| Console observation | Follow-up in Step 6 | Linux WebKit emitted two aborted Next.js prefetch warnings during rapid route changes. The loaded pages and form actions passed. |

[Screenshots at 390 and 1440 px](../screens/step-3/).
