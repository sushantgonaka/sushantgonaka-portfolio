# Project Handoff

## Project

This is Sushant Gonaka's zero-dependency static portfolio for video editing and content shooting, deployed via GitHub Pages from the `main` branch (`https://sushantgonaka.github.io/sushantgonaka-portfolio/`). It includes the portfolio page, a standalone 1-page printable editorial resume (`resume.html` and pre-rendered `./assets/sushant-gonaka-resume.pdf`), local photo/reel assets, and a configuration-driven work gallery.

## Key Files

- `index.html`: portfolio structure and sections
- `resume.html`: standalone print-ready editorial resume sheet
- `assets/sushant-gonaka-resume.pdf`: pre-rendered 1-page A4 resume PDF
- `styles.css`: warm stone editorial styling and responsive breakpoints (desktop, Windows laptops, iPad portrait/landscape, mobile)
- `data/portfolio-config.js`: bio, public email, metrics, categories, 11 portfolio works, timeline craft notes, toolkit, workflow specs, and experience
- `js/app.js`: page rendering, filtering, Instagram `/embed/` modal, D-Log M comparison slider, and contact form logic
- `assets/`: profile photos and reel thumbnails (exact lowercase filenames required for Linux/GitHub Pages)
- `readme.md`: full cross-machine continuation guide, visual/editorial decisions, local preview, and deployment steps

## Working Conventions

- Keep the site dependency-free unless the user asks otherwise.
- Update portfolio copy and reel data in `data/portfolio-config.js` instead of duplicating content in HTML.
- Preserve the warm stone editorial style (`#e2e0d8`, `#eceae3`, `#121212`, `#c9362b`, `Rubik`, `Dancing Script`, `DM Sans`, `JetBrains Mono`) and responsive behavior across all viewports.
- Reference creator/client accounts by Instagram `@handle` (`@akshyadavvv`, `@thatredride`, `@sushantgonakaa`, `@sakemuraa`) rather than real names.
- Never commit secrets, tokens, phone numbers, or fabricated claims/URLs.
- Keep all asset filenames and references exact lowercase to avoid broken images on GitHub Pages.
- Preview locally with `python3 -m http.server 4179` from the project root.

## Handoff Status

All portfolio edits, responsive updates, brand credits, `@handle` cleanups, and the single-page resume PDF are committed and live on GitHub Pages (`main`). Review `readme.md` before starting new changes on another machine.
