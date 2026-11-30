# Rules for agents working on this repository

Read this file at the start of every session. If anything here conflicts with a prompt, stop and ask.

## The goal

A marketing website for **Jae O Financial**, an independent financial planning firm, built to the visual standard of [primefold.ai](https://primefold.ai/) and [datalign.com](https://datalign.com/): clean, editorial, generous space, and smooth scroll-driven motion. The client's words: **"modern not wild"**, and **"we are nice, behind the scenes I am an actual expert with very heavy lifting as a background."**

## Hard rules

1. **Build only the step you were given** in `docs/05-steps.md`. Do not start the next step, do not "improve" other pages.
2. **Copy comes from `docs/04-content.md`.** Do not write new marketing text, statistics, awards, credentials or client numbers. If text is missing, use the exact placeholder the content file gives and list it in your report.
3. **No copied code or designs.** Never use code, HTML, CSS, bundles or assets from Primefold, Scrolltide, Datalign, Creative Planning or Ritholtz. They are references for the look only. Scrolltide components are paid and their license forbids reuse.
4. **Free and open-source only.** Allowed: the libraries in `docs/02-architecture.md`. Patterns from shadcn/ui, Magic UI, Aceternity UI (free components), React Bits and 21st.dev free components are allowed if their license permits commercial use; note the source in a comment at the top of the file. Ask before adding any other dependency.
5. **Clean routing.** Every page is a folder in `app/` with a `page.tsx`. URLs never end in `.html`. Never serve raw HTML files from `public/`.
6. **Real components.** One section = one React component in `components/sections/`. Content lives in `content/`, never hard-coded inside components (except tiny UI labels).
7. **Motion must respect `prefers-reduced-motion`.** Every animation has a reduced-motion fallback (static or simple fade). Pinned/horizontal scroll sections become vertical stacks on mobile (< 768 px).
8. **TypeScript strict, no `any`.** `npm run lint`, `npm run typecheck` and `npm run build` must pass before you commit.
9. **Do not push, merge or deploy** unless the step says so. Commit locally on this branch with `step N: <title>`.
10. **Report honestly.** If something does not work, say so. Do not mark a step done if a check fails.

## Assets

Fonts, icons and the eight existing photos are on branch `design/premiere-vitrine` under `src/assets/`. Step 1 explains how to bring them into this branch. Extra photos or videos must come from free-license sources (Unsplash, Pexels) and be listed in `docs/assets-credits.md` with their URL.
