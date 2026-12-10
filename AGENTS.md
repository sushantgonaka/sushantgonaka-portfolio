# Project Handoff

## Project

This is Sushant Gonaka's zero-dependency static portfolio for video editing and content shooting. It includes the portfolio page, a print-to-PDF resume page, project assets, and a configuration-driven work gallery.

## Key files

- `index.html` — portfolio structure and sections
- `resume.html` — standalone resume
- `styles.css` — visual styling and responsive layouts
- `data/portfolio-config.js` — bio, contact details, categories, reels, skills, and experience content
- `js/app.js` — page rendering and interactive behavior
- `assets/` — profile images, reel thumbnails, and resume PDF
- `README.md` — customization and local preview instructions

## Working conventions

- Keep the site dependency-free unless the user asks otherwise.
- Update portfolio copy and reel data in `data/portfolio-config.js` when possible instead of duplicating content in HTML.
- Preserve the existing visual style and responsive behavior when editing the site.
- Do not invent client names, results, credentials, or reel URLs. Confirm uncertain portfolio claims with the user.
- Preview locally with `python3 -m http.server 4179` from the project root.

## Handoff status

No specific unfinished change or task was documented when this note was created. Check the user's latest request and the current files before choosing what to work on next. This folder did not contain Git metadata during the initial inspection, so take care to preserve existing files when editing.
