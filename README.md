# Jae O Financial · Website rebuild (Next.js)

This branch starts from zero. It contains **only the build plan**. Coding agents build the site from it, step by step, and a reviewer checks each step against the plan before the next one starts.

## Read in this order

1. [AGENTS.md](AGENTS.md): rules every agent must follow. Read it first, every session.
2. [docs/01-brief.md](docs/01-brief.md): what the client asked for, and what the team decided on the 30 Nov call.
3. [docs/02-architecture.md](docs/02-architecture.md): stack, folder structure, routing, conventions.
4. [docs/03-design-system.md](docs/03-design-system.md): colours, type, layout, motion rules and the spec of every animated section.
5. [docs/04-content.md](docs/04-content.md): all the copy, page by page. Agents paste it, they don't invent it.
6. [docs/05-steps.md](docs/05-steps.md): the build steps, each with its scope and acceptance criteria.
7. [docs/06-review-checklist.md](docs/06-review-checklist.md): what the reviewer checks before a step is accepted.

## How to run a step

Give an agent this prompt, replacing `N`:

> Read `AGENTS.md`, then `docs/01` to `docs/04`. Build **Step N** from `docs/05-steps.md` exactly as specified, nothing more. When done, run the checks listed in the step, commit with the message `step N: <title>`, and write a short report: what you built, what you could not do, and anything in the plan that looked wrong.

Then ask the reviewer to check Step N with `docs/06-review-checklist.md`.

## Status

| Step | Title | Status |
|---|---|---|
| 1 | Scaffold, design tokens, layout shell, all routes | Done |
| 2 | Home page (the review link for Jae) | Built · Safari verification pending |
| 3 | Services, Who we are, Say hello | To do |
| 4 | Insights, GH2 EDGE, legal pages, 404 | To do |
| 5 | Client site mock-up | To do |
| 6 | Motion polish, accessibility, performance | To do |
| 7 | Deploy a preview link | To do |

Agents update this table when they finish a step.
