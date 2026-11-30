# Step 5 · Client site mock-up

**Accepted.**

| Check | Result | Evidence |
|---|---|---|
| Scope, content and dependencies | Pass | Login and dashboard use the supplied mock data, common type, palette and components. No dependency changes. |
| Clean checkout | Pass | `npm ci`, lint, typecheck and production build passed from a staged snapshot. |
| Routing and indexing | Pass | Header Client login leads to the login preview. The mock sign-in opens the dashboard and Sign out returns. Both routes show the preview badge and `noindex`. |
| Local-only behavior | Pass | Browser request monitoring found no credential submission, file upload, payment traffic or external request. File selection and drag-and-drop append file names in memory. Download returned the sample PDF with its listed filename, without an HTTP request. |
| Disabled controls | Pass | Both payment buttons are disabled with keyboard-reachable tooltips. Forgot password is disabled. Calendar and Settings are preview-only because the plan supplies no event year, time zone or settings content. |
| Responsive and keyboard | Pass | Both pages fit at 320, 390, 768, 1024 and 1440 px. The collapsible mobile navigation opens by keyboard and its links reach the dashboard sections. |

[Screenshots at 390 and 1440 px](../screens/step-5/).
