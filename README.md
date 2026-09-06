# ughhung.github.io

My personal portfolio — a comic-book-themed single page holding five student software
projects. Live at **[ughhung.github.io](https://ughhung.github.io/)**.

Each project card opens a modal laid out as a one-page comic: a title panel, the problem,
what it is, the tech stack, and links out to the deck, repo or demo.

## Stack

No framework and no build step — hand-written HTML, CSS and JavaScript, served straight
off GitHub Pages.

| Path | What it does |
| --- | --- |
| `index.html` | The whole page. Each project card carries a `<template>` holding its comic panels. |
| `styles.css` | All styling. Palette and spacing live as custom properties in `:root`. |
| `app.js` | ~40 lines: clones a card's `<template>` into a native `<dialog>` and opens it. |
| `images/` | Project screenshots and the site icons. |

It leans on platform features instead of libraries — native `<dialog>` for the modals
(focus trap, Esc-to-close and `::backdrop` come free), `<template>` for the comic markup,
CSS Grid, `clamp()`, `clip-path` for the sound-effect bursts, and a checkbox-only mobile
nav. Fonts are Anton and Inter from Google Fonts. There are no dependencies to install.

## Running it

Open `index.html` in a browser. That's it.

For a local server (needed if you want to test anything origin-sensitive):

```sh
python3 -m http.server 8000
# → http://localhost:8000
```

## Deploying

Push to `main`. GitHub Pages serves the repo root.

## Adding a project

In `index.html`, copy an existing `<article class="project-card">` block and update:

1. The card — image, `alt`, tag pill, label, title, blurb.
2. The `data-comic` / `data-title` attributes on its `<button class="card-trigger">`.
3. The matching `<template id="comic-…">` — five `.panel` divs. Panel spans are
   class-driven (`panel-lead`, `panel-tall`, `panel-wide`) over a 3-column grid, so you
   can add or drop panels and the rest reflows.

## Accessibility

Single `<h1>`, alt text on every image, a skip link, visible focus states, and the hero
animation is disabled under `prefers-reduced-motion`. Contrast has been checked against
WCAG AA.
