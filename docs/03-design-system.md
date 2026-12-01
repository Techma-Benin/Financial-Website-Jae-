# 03 · Design system and motion

Quality bar: Primefold and Datalign. Calm, editorial, precise. "Modern not wild": one signature motion per section, never everything moving at once.

## Tokens

Define in `app/globals.css` with Tailwind 4 `@theme`.

| Token | Value | Use |
|---|---|---|
| `--color-ink` | `#121b36` | Text, dark sections |
| `--color-paper` | `#fcfcfa` | Page background |
| `--color-mist` | `#eef2fd` | Soft panels |
| `--color-line` | `#d5dbeb` | Rules, card borders |
| `--color-muted` | `#4e586e` | Secondary text |
| `--color-turquoise` | `#00766b` | Primary actions, links and focus |
| `--color-turquoise-light` | `#56d8c7` | Turquoise details on dark surfaces |
| `--color-gold` | `#ffae47` | Dark-panel actions, data highlights, and interactive accents |
| `--color-gold-ink` | `#865000` | Text on light surfaces |
| `--color-gold-light` | `#ffdb84` | Text on dark surfaces and the GH2 EDGE feature-card gradient |
| `--color-gold-soft` | `#ffebb9` | Navigation feedback and the light end of the feature-card gradient |
| `--color-night` | `#0b1226` | Dark sections (Expertise, footer) |
| `--font-sans` | Instrument Sans | UI and headings |
| `--font-serif` | Newsreader (+ italic) | One accent word per headline, quotes |
| `--ease-out` | `cubic-bezier(.22,1,.36,1)` | All UI transitions |
| `--radius-card` | `1.25rem` | Cards and panels |

## Type scale

| Role | Size (clamp) | Weight / tracking |
|---|---|---|
| Display (hero) | `clamp(2.75rem, 6.5vw, 6rem)` | 600, `-0.04em`, line-height 0.95 |
| H2 | `clamp(2rem, 4vw, 3.5rem)` | 600, `-0.03em` |
| H3 | `clamp(1.25rem, 2vw, 1.75rem)` | 600 |
| Body L | `1.25rem` | 400, line-height 1.5 |
| Body | `1rem`–`1.0625rem` | 400 |
| Eyebrow | `0.8125rem` uppercase | 600, `0.12em` |

Pattern for headlines: mostly sans, one key word in Newsreader italic (e.g. "Clear advice for the decisions that *shape* your life.").

## Layout

- Container: `max-width: 86rem`, side gutter `clamp(1.25rem, 4.6vw, 5.5rem)`.
- Section spacing: `clamp(6rem, 12vw, 10rem)` top/bottom.
- 12-column grid on desktop, single column below 768 px.
- Alternate light (`paper`) and dark (`night`) sections to give rhythm: Hero light → Expertise dark → Services light → How we work mist → Meet Jae light → Insights light → FAQ light → Say hello dark → Footer dark.

## Components

- **Header:** fixed, transparent over the hero, turns to `paper` with blur and a bottom line after 40 px of scroll. Hides on scroll down, shows on scroll up. Logo left; links centre; `Client login` text link + `Say hello` button right. Mobile: full-screen menu (Radix Dialog), links stagger in.
- **Buttons:** on hover and keyboard focus, gold buttons switch to white and turquoise, white, glass, and secondary buttons switch to gold. Arrow icons move 4 px when motion is enabled.
- **Cards:** `paper` on `mist` or white on `paper`, 1 px `line` border, radius card, hover lift `translateY(-4px)` + shadow.
- **"+" Accordion:** full-width rows separated by 1 px lines; title left, a `+` icon right that rotates to `×`; content height animates with Motion; only one open at a time per list. Keyboard and screen-reader accessible (Radix Accordion).
- **Footer:** firm, contact, navigation and disclosures on paper. The oversized white wordmark appears on the dark panel below.

## Imagery

- Use the existing photos (`consultation`, `hero-office`, `planning`, `work-table`, `near-window`, `street-conversation`, `city`, `architecture`) and add free Pexels/Unsplash photos or short videos when needed (credit them).
- **Never put text over the main subject of a photo.** Text sits on a clear area, or beside the photo.
- Prefer motion over static backgrounds: a muted looping video (≤ 4 MB, `.mp4` + poster) or a slow scale/parallax on the photo.

## Motion specs (one per section)

All built with GSAP ScrollTrigger or Motion. All have the reduced-motion fallback in brackets.

| # | Section | Effect | Spec |
|---|---|---|---|
| M1 | Header | Arrive + hide/show | Slides down 0.6 s on load; hides on scroll down, returns on scroll up. [No hide/show, always visible] |
| M2 | Hero | Headline reveal + media zoom | SplitText by words, each word rises 100 % → 0 with 0.06 s stagger, 0.9 s `ease-out`. Below the text, a rounded media "pill" (video or photo) scales from 60 % width to full-bleed as you scroll the first 100 vh (`scrub: true`), corner radius goes 2 rem → 0. [Text visible, media full-size, no scrub] |
| M3 | Expertise | **Pinned flip cards** | Section pins for ~300 vh. Four cards in a row (2×2 on tablet). As scroll progresses, card 1, 2, 3, 4 flip in turn (`rotateY` 0 → 180°, `transform-style: preserve-3d`, `backface-visibility: hidden`). Progress dots under the cards. On hover (desktop) a card can also flip manually. [Mobile and reduced motion: no pin, each card shows front then back stacked] |
| M4 | Services scroll | **Horizontal multi-panel track** | Section pins; vertical scroll moves a track of 8 panels horizontally (`x: -(trackWidth - viewport)`). Each panel's image scales 1.15 → 1 as it enters. A counter "03 / 08" updates. [Mobile and reduced motion: vertical list of cards] |
| M5 | How we work | **Line draws between steps** | An SVG dashed path connects 3 steps; `stroke-dashoffset` animates with scroll; each step fades/rises when the line reaches it. [All visible, line static] |
| M6 | Meet Jae | Portrait reveal | Portrait clip-path `inset(100% 0 0 0)` → `inset(0)` on enter; quote in serif italic fades in line by line. [Static] |
| M7 | Insights | Card stagger + hover | Cards rise with 0.1 s stagger on enter; hover lifts and zooms image 1.05. [Static, hover kept] |
| M8 | FAQ | "+" accordion | Height animation with Motion, icon rotates 45°. [Instant open] |
| M9 | Say hello band | Magnetic button + gradient drift | The button follows the cursor slightly (max 8 px); a soft turquoise and gold glow drifts slowly in the background. [Static] |
| M10 | Services page | Hover list | Each service row: on hover, a photo slides in on the right and the row background fills; click opens "+" details. [No photo slide] |
| M11 | Who we are | Focus text reveal | The values headline goes from `blur(8px)` + 20 % opacity to sharp, word by word, with scroll. [Sharp] |
| M12 | Page transitions | Fade | Content fades/rises 12 px on route change (Motion). [None] |

Performance: animate only `transform`, `opacity`, `clip-path`, `filter` on small elements. Target Lighthouse Performance ≥ 90 on desktop for Home.
