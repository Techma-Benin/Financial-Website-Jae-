# 04 · Content

All site copy. Agents copy it into the `content/` files; they do not rewrite it.

Written for review: wording is in the style of comparable financial-planning sites so the design looks complete. Jae will correct it. **Never add statistics, awards, credentials, client counts or regulatory claims** that are not in this file. Text in `{{double braces}}` is a placeholder: render it exactly as written (it reads naturally) and list it in your report.

---

## Site-wide (`content/site.ts`)

- Firm name: **Jae O Financial**
- Tagline: Independent financial planning
- Nav: Services · GH2 EDGE · Insights · Who we are
- Header right: `Client login` (→ `/client`) · `Say hello` (button → `/say-hello`)
- Contact: email `{{hello@jaeofinancial.com}}` · phone `{{(000) 000-0000}}` · `{{City, State}}`
- Footer line: Thoughtful planning for the decisions that shape your life.
- Footer columns: **Explore** (Services, GH2 EDGE, Insights, Who we are, Say hello) · **Clients** (Client login) · **Legal** (Privacy policy, Disclosures, Terms of use)
- Disclosure paragraph (footer, small text):
  > Jae O Financial provides financial planning and advisory services. The information on this website is for general educational purposes only and is not individual investment, tax or legal advice. Past performance does not guarantee future results. All investing involves risk, including the possible loss of principal. {{Registration and regulatory details to be provided by Jae O Financial.}}
- © line: © 2026 Jae O Financial. All rights reserved.

---

## Home `/` (`content/home.ts`)

### 1. Hero
- Eyebrow: Independent financial planning
- Headline: Clear advice for the decisions that *shape* your life.
- Sub: We keep things simple for you and do the heavy lifting behind the scenes: the planning, the numbers, the tax and estate details, and the coordination with everyone involved.
- Primary button: Say hello → `/say-hello`
- Secondary button: Explore our services → scrolls to Services
- Small line under buttons: Free first conversation · No obligation
- Media: `consultation` photo or a calm video of a planning meeting (text must not cover faces).

### 2. Expertise · flip cards (dark section)
- Eyebrow: Our expertise
- Headline: Simple on the front. *Serious* behind it.
- Intro: You see a clear plan and a friendly face. Behind every page is careful, technical work. Scroll to turn the cards.

| # | Front title | Front line | Back title | Back text |
|---|---|---|---|---|
| 1 | A plan you can actually read | Your goals, priorities and next steps on a few clear pages. | Behind it | Cash-flow modelling, scenario testing, retirement projections and stress tests behind every line of the plan. |
| 2 | Fewer tax surprises | We look ahead, not just at filing season. | Behind it | Multi-year tax projections, timing of income and withdrawals, account location and close coordination with your accountant. |
| 3 | Your family, protected | Who receives what, and who decides when you can't. | Behind it | A review of wills, trusts, beneficiaries and insurance coverage, with gaps flagged and resolved alongside your attorney. |
| 4 | One person who sees everything | No more repeating your story to every adviser. | Behind it | We coordinate your accountant, attorney and insurance specialists and keep one shared record of every decision. |

### 3. Services scroll
- Eyebrow: What we do
- Headline: Everything your money touches, *in one place*.
- Intro: Start with one question or bring us the whole picture. Every service connects back to the same plan.
- Panels: the 8 services from `content/services.ts` (title + short line + image), each linking to `/services#<slug>`.
- End link: See all services →

### 4. How we work (mist section)
- Eyebrow: How we work
- Headline: Three steps. *No jargon.*

| Step | Title | Text |
|---|---|---|
| 01 | Say hello | A short, free conversation about where you are today and what is on your mind. No obligation, no sales pitch. |
| 02 | We build your plan | We gather the details, run the numbers and come back with clear priorities and the reasons behind them. |
| 03 | We stay with you | Regular reviews, and a call whenever life changes: a new job, a sale, a child, a retirement date. |

### 5. Meet Jae
- Eyebrow: Who you'll work with
- Headline: A real person, *not a call centre*.
- Text: Jae O founded the firm to give individuals and families the kind of careful, joined-up advice usually reserved for much larger clients. You will always know who is looking after you, and you will always get a straight answer.
- Quote (serif italic): "My job is to make the complicated parts my problem, not yours." — Jae O
- Three pillars:
  - **Independent** · We don't sell products. Our advice follows your interests.
  - **Thorough** · Every recommendation is backed by numbers you can see.
  - **Personal** · One dedicated person who knows your story.
- Link: More about us → `/who-we-are`
- Image: `near-window` photo as a placeholder portrait {{Replace with a portrait of Jae}}.

### 6. Insights
- Eyebrow: Insights
- Headline: Notes from the desk.
- Intro: Short reads on planning, taxes and the decisions that matter.
- 3 latest articles from `content/insights/`. Link: All insights →

### 7. FAQ
- Eyebrow: Questions
- Headline: Good questions, *straight answers*.
- Items: FAQ 1–6 from `content/faq.ts` (below).

### 8. Say hello band (dark)
- Headline: Could your plan be working *harder* for you?
- Text: Tell us a little about yourself. We reply within one business day.
- Button: Say hello → `/say-hello`

---

## Services `/services` (`content/services.ts`)

- Page hero eyebrow: Services
- Headline: Services built around *one plan*: yours.
- Intro: Most people don't need more products. They need someone to connect the pieces. Pick the area that matters most today; we'll make sure it fits with everything else.

Each service: `slug`, `title`, `short` (one line, used on home panels), `covers` (list), `forWho`, `youGet`, `image`.

1. **Financial planning** (`financial-planning`, image `planning`)
   - Short: The foundation: your goals, cash flow and priorities in one plan.
   - Covers: goals and timelines · budgeting and cash flow · savings and debt strategy · major purchases · education funding
   - For: anyone who wants a clear picture and a plan to follow.
   - You get: a written plan, a prioritised action list and regular reviews.
2. **Investment management** (`investment-management`, image `city`)
   - Short: Portfolios built for your plan, not a model off the shelf.
   - Covers: asset allocation · diversified, low-cost portfolios · rebalancing · risk management · ongoing monitoring
   - For: investors who want discipline and transparency.
   - You get: a clear investment policy, regular reporting and no surprises.
3. **Retirement planning** (`retirement-planning`, image `near-window`)
   - Short: When you can stop, how much you can spend, and what to draw first.
   - Covers: retirement date scenarios · income planning · withdrawal order · Social Security / pension timing · healthcare costs
   - For: people within 15 years of retirement, or already retired.
   - You get: a retirement income plan you can actually live on.
4. **Tax planning** (`tax-planning`, image `work-table`)
   - Short: Year-round, forward-looking tax strategy.
   - Covers: multi-year tax projections · timing of income and deductions · account location · charitable giving strategies · coordination with your accountant
   - For: anyone whose tax bill feels bigger than it should be.
   - You get: a yearly tax plan and a list of actions before deadlines.
5. **Estate & legacy planning** (`estate-planning`, image `architecture`)
   - Short: Make sure the right people receive what you intend.
   - Covers: wills and trusts review · beneficiary designations · gifting strategies · guardianship and powers of attorney · working with your attorney
   - For: families who want their wishes clear and documented.
   - You get: an estate map and a checklist your family can follow.
6. **Insurance & risk** (`insurance-risk`, image `street-conversation`)
   - Short: So one bad event doesn't undo the plan.
   - Covers: life and disability coverage · long-term care · liability and property review · employer benefits
   - For: households who rely on one or two incomes.
   - You get: an independent coverage review, without a sales pitch.
7. **Equity compensation** (`equity-compensation`, image `hero-office`)
   - Short: Stock options, RSUs and company shares, handled with a plan.
   - Covers: vesting schedules · exercise and sale timing · concentration risk · tax impact
   - For: employees and executives paid partly in company stock.
   - You get: a vesting and sale strategy tied to your goals.
8. **Business owners** (`business-owners`, image `consultation`)
   - Short: Link the business and the household in one strategy.
   - Covers: owner compensation · retirement plans for you and your team · succession and exit planning · business and personal tax coordination
   - For: founders and owners of private companies.
   - You get: a plan where business decisions and family goals line up.

Below the list:
- **How we're paid** · Fees are agreed in writing before we start, so you always know what you pay and why. {{Fee details to be confirmed by Jae O Financial.}}
- FAQ 1, 2, 4, 7 (accordion)
- Say hello band

---

## FAQ (`content/faq.ts`)

1. **What does a financial planner actually do?** We look at your whole financial life (savings, investments, taxes, insurance and estate) and turn it into one plan with clear priorities. Then we help you carry it out and adjust it as life changes.
2. **How is financial planning different from investment management?** Investment management is about the portfolio. Planning is about everything the portfolio is for: when you can retire, how to pay less tax, who inherits. We do both, and keep them connected.
3. **Do I need you if I already have an accountant or an attorney?** Often, yes. We don't replace them; we coordinate them, so tax, legal and investment decisions point in the same direction and nothing falls between the cracks.
4. **How are you paid?** Fees are agreed in writing before any work starts, so you always know what you pay and why. {{Fee model to be confirmed by Jae O Financial.}}
5. **What does working together look like?** A free first conversation, then a plan within a few weeks, then regular reviews. And a phone call whenever something important changes.
6. **Who do you work with?** Individuals, families, professionals and business owners who want careful, personal advice, whether they are just getting organised or preparing for retirement.
7. **Is my information kept private?** Yes. We only use your information to advise you, we never sell it, and documents are exchanged through a secure client site.

---

## Who we are `/who-we-are` (`content/about.ts`)

1. **Hero**
   - Eyebrow: Who we are
   - Headline: A small firm, *on purpose*.
   - Text: We'd rather know a few families well than thousands of clients a little. That is how we give advice that is both friendly and rigorous.
2. **Jae's story** (portrait + text)
   - Heading: Meet Jae O
   - Text: Jae O started Jae O Financial with a simple idea: the people we advise deserve the same depth of analysis as large institutions, delivered with patience and in plain language. Clients come to Jae for clarity, and stay for the attention to detail behind every recommendation. {{Background, credentials and years of experience to be provided by Jae.}}
3. **What we believe** (values, focus-reveal headline)
   - Headline: Plain words. Real numbers. *Your interest first.*
   - **Plain words** · If we can't explain it simply, we don't recommend it.
   - **Evidence over hype** · Decisions are backed by analysis, not headlines or trends.
   - **Your interest first** · We don't sell products, so our only incentive is your outcome.
4. **Your team around you** (diagram: client in the centre, Jae as lead, connected to accountant, attorney, insurance specialist, investment research)
   - Heading: One lead, every specialist.
   - Text: You work with Jae. Jae works with the specialists your situation needs and keeps everyone aligned on one plan.
5. Say hello band

---

## GH2 EDGE `/gh2-edge` (`content/gh2-edge.ts`)

Real content is pending from Jae. Build a strong, finished-looking page with neutral copy:
- Eyebrow: GH2 EDGE
- Headline: GH2 EDGE
- Sub: A dedicated program from Jae O Financial. Full details are coming soon.
- Three "+" items:
  - **What it is** · {{Description of GH2 EDGE to be provided by Jae.}}
  - **Who it's for** · {{Audience to be provided by Jae.}}
  - **How to join** · Leave your details and we'll contact you as soon as GH2 EDGE opens.
- Form: name + email + "Notify me" (same server action as Say hello, with `topic: "GH2 EDGE"`).

---

## Insights (`content/insights/*.mdx`)

Frontmatter: `title`, `slug`, `excerpt`, `category` (Planning | Taxes | Retirement | Estate | Investing), `date`, `readingTime`, `image`.

- Page hero: Eyebrow "Insights" · Headline "Notes from the *desk*." · Intro "Short, practical reads on planning, taxes and the decisions that matter."
- Category filter chips; first article is featured (large card).

Three launch articles (agents write ~500–700 words each in the same tone: practical, plain language, no promises of returns, ends with a soft invitation to say hello):
1. **Five questions your financial plan should answer** (Planning) · When can I stop working? How much can I safely spend? What happens if I can't work? Am I paying more tax than I need to? Who receives what? 
2. **Before you sell, retire or buy: a checklist for big money decisions** (Planning) · Clarify the goal, list the options, check tax impact, test the worst case, decide who needs to be involved, write down why.
3. **Getting your accountant, attorney and adviser on the same page** (Estate) · Why advice gets fragmented, what a shared brief looks like, who leads, how often to meet.

---

## Say hello `/say-hello`

- Eyebrow: Say hello
- Headline: Say hello. *We'll take it from there.*
- Left column reassurance list:
  - A free first conversation, with no obligation.
  - A real person replies within one business day.
  - Your information stays private.
- Form fields: Name* · Email* · Phone (optional) · "What would you like to talk about?" chips (Planning, Retirement, Taxes, Estate, Investments, Business, GH2 EDGE, Something else) · Message* · consent checkbox "I agree to be contacted about my enquiry."
- Button: Send message
- Success state: "Thank you. Your message is on its way, and we'll reply within one business day."
- Error state: "Something went wrong. Please try again or email us at {{hello@jaeofinancial.com}}."
- Below the form: email, phone, location from `site.ts`.

---

## Client site mock-up (`content/portal.ts`)

Visible badge on both pages: **Preview: for review only**. `noindex`.

**`/client` (login)**
- Headline: Welcome back.
- Sub: Sign in to view your documents, upload files and pay invoices securely.
- Fields: Email · Password · "Sign in" button (goes to `/client/dashboard`, no real auth) · "Forgot password?" (disabled)
- Side panel: photo `work-table` + "Your plan, your documents and your invoices, all in one secure place."

**`/client/dashboard` (mock data)**
- Greeting: Good morning, Alex.
- Cards:
  - **Your next review** · Tuesday, 14 January · 10:00 · "Add to calendar"
  - **Documents** · list: 2026 Financial Plan.pdf · Q4 Portfolio Report.pdf · Estate Checklist.pdf · each with Download
  - **Upload files** · drag-and-drop zone: "Drop statements or tax documents here" (files are not uploaded; show them in a local list with a "Preview only" note)
  - **Invoices** · INV-2026-012 · Planning fee · $1,200 · Due 15 Jan · buttons "Pay with Stripe" and "Pay with PayPal" (disabled, tooltip "Available after setup")
  - **Messages** · "Your updated plan is ready for review." — Jae O, 2 days ago
- Sidebar nav: Overview · Documents · Invoices · Messages · Settings · Sign out (→ `/client`)

---

## Legal (`content/legal.ts`)

Three pages with clean typography and a table of contents. Body text: a short neutral placeholder paragraph per heading, ending with {{Final text to be provided by Jae O Financial.}}
- **Privacy policy** · headings: Information we collect · How we use it · How we protect it · Your choices · Contact
- **Disclosures** · headings: Advisory services · Regulatory registration · Conflicts of interest · Fees · Important information
- **Terms of use** · headings: Using this website · No individual advice · Intellectual property · Limitation of liability · Changes

## 404
- Headline: This page took a *different route*.
- Text: The page you're looking for doesn't exist or has moved.
- Buttons: Back to home · Say hello

---

## Claims Jae must confirm before going live

The draft copy contains positioning statements that are reasonable for review but must be confirmed: "independent", "we don't sell products", "your interest first", "reply within one business day", the 8 services, the client types in FAQ 6, the Meet Jae story and quote, and every `{{placeholder}}`. The reviewer lists them in the message that sends Jae the preview link.
