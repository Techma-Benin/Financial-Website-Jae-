# 01 · Brief

## The client

**Jae O Financial**, an independent financial planning / advisory practice run by Jae O. Small firm, personal service, deep technical expertise.

Positioning in Jae's own words (client chat, 22 Nov 2026):
- "we have a lot of services and I don't want to excessively crowd the front page"
- "we are nice; behind the scenes I am an actual expert with very heavy lifting as a background"
- "we will need pretty flipcard scrollart in the front page"
- "modern not wild"
- "i need 'modular' just in case we need to change course (a certainty)"

## Pages the client asked for (19 and 24 Nov)

1. Homepage
2. Services offered
3. Publications / articles
4. Client site with Stripe/PayPal integration and upload capabilities
5. Who we are
6. Say hello to us (landing page)
7. **GH2 EDGE** as a main menu item
8. Global footer for regulatory information, link to privacy policy, etc.

Homepage order Jae suggested: hero, expertise, services as a scroll, simple contact, FAQ, contact ("this might be too much").

## References the client gave

| Site | What Jae said | What we take |
|---|---|---|
| [ritholtzwealth.com](https://www.ritholtzwealth.com/) | "not awful" | Sequence: short promise → three pillars → services → insights → team → "Let's get started". Clean services naming. Regulatory footer. |
| [datalign.com](https://datalign.com/) | "the multipanel rows are good but modern tech is better now" | Rows of 3–4 panels ("How it works" in 3 steps, trust cards, blog cards), FAQ that explains the basics. |
| [creativeplanning.com](https://creativeplanning.com/) | "has the '+' where they are reducing # of pages and populating with answers, but it is kinda ugly" | Fewer pages, answers open in place with "+". Done cleanly. |
| [scrolltide.co](https://www.scrolltide.co/) | "the advancements for flexibility have exploded" | The feel of scroll-driven motion only. Components are paid: **never copy them**, rebuild similar effects with free libraries. |

The team also uses [primefold.ai](https://primefold.ai/) as the visual quality bar (layout, spacing, polish), not as code.

## Team call, 30 Nov 2026 (Bill and Masdouk)

- **Time is short.** Masdouk needs a link to share with Jae **today** so Jae can start reviewing and giving feedback. Step 2 (home page) + Step 7 (preview link) are the priority; the other pages follow.
- **Content:** don't spend long on exact wording. Use content in the style of comparable financial-services sites so the design looks complete. Jae will correct it. (This is why `docs/04-content.md` is fully written.)
- **Design:** Jae is "really into motion design". Each section should feel alive. Avoid plain static background pictures: prefer motion (video, slow parallax / zoom) and photos where the text does **not** cover the main subject of the image.
- **No paid components.** Scrolltide is all premium; build our own or use free libraries (21st.dev free components are fine).
- **Client portal:** not in the first delivery. Build a **mock-up** (login page + a sample dashboard) to show Jae what it could look like. The real portal (accounts, uploads, Stripe/PayPal) needs Jae's rules and probably a deadline extension.
- Hosting: the team mentioned moving the app to Replit later; any host that gives a shareable preview link is fine for review.

## Open facts to get from Jae (do not invent them)

- What GH2 EDGE is and what its page should say.
- Which services Jae actually offers (the content file proposes 8).
- Bio, credentials, years of experience, photo.
- Who the clients are and where (country / regions).
- Regulator and required documents (e.g. Form ADV / CRS for a US RIA), disclosure paragraph, privacy policy.
- Fee model.
- Contact email for the form, booking link, phone, address.
- How the client portal should work.
