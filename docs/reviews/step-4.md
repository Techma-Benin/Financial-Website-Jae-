# Step 4 · Insights, GH2 EDGE, legal pages, 404

**Decision: Accept.**

| Check | Result | Evidence |
|---|---|---|
| Scope and dependencies | Pass | Added three MDX articles, the Insights index and filters, GH2 EDGE, the legal documents, the final 404 and their navigation. `next-mdx-remote` is listed in the architecture. |
| Clean checkout | Pass | `npm ci`, lint, typecheck and production build passed from a staged snapshot. |
| Routing and sitemap | Pass | Build marked all six article and legal detail URLs as prerendered SSG. The sitemap contains exactly 12 public URLs and excludes the client routes. Unknown article, legal and page paths returned HTTP 404. |
| Copy | Pass | The three drafts follow the supplied outlines and close with an invitation to Say hello. The neutral legal paragraphs retain the exact pending-text placeholder. Supplied GH2 copy and placeholders are unchanged. |
| Insights and legal behavior | Pass | Chrome checked category filters, Home links to all three articles, article markup, and a keyboard-accessible legal table of contents with working anchors. |
| GH2 behavior | Pass | Chrome opened both placeholder answers and submitted a synthetic name and email through the shared server action. The topic was GH2 EDGE. No email was sent. |
| Design, motion and accessibility | Pass | Reviewed the light editorial pages and the dark GH2 hero. Images and text occupy separate areas. The GH2 gradient pauses under reduced motion. |
| Responsive layouts | Pass | Five viewport checks passed at 320, 390, 768, 1024 and 1440 px. |

[Screenshots at 390 and 1440 px](../screens/step-4/).
