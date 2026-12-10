# Sushant Gonaka | Video Editor & Content Shooter Portfolio

Zero-dependency static portfolio and 1-page editorial resume for **Sushant Gonaka**, hosted on **GitHub Pages** at `https://sushantgonaka.github.io/sushantgonaka-portfolio/`.

This file serves as both the repository documentation and a **clean, self-contained project handoff** so work can continue seamlessly on another machine (and in a new AI chat session) without storing private credentials, phone numbers, or sensitive session data in Git.

---

## Live Links

- **GitHub Repository**: https://github.com/sushantgonaka/sushantgonaka-portfolio
- **Live Portfolio**: https://sushantgonaka.github.io/sushantgonaka-portfolio/
- **Live Resume Sheet**: https://sushantgonaka.github.io/sushantgonaka-portfolio/resume.html
- **Direct 1-Page PDF Resume**: https://sushantgonaka.github.io/sushantgonaka-portfolio/assets/sushant-gonaka-resume.pdf

---

## Quick Start on a New Machine

### 1. Clone & Sync Repository

```bash
git clone https://github.com/sushantgonaka/sushantgonaka-portfolio.git
cd sushantgonaka-portfolio
```

If updating an older local checkout from another computer before making edits:

```bash
git fetch origin
git reset --hard origin/main
```

### 2. Preview Locally

```bash
python3 -m http.server 4179
```

Open `http://localhost:4179` (and `http://localhost:4179/resume.html`) in a browser.

### 3. Deploy Updates

GitHub Actions (`.github/workflows/pages.yml`) automatically deploys every push to `main` via `actions/deploy-pages@v4`:

```bash
git add .
git commit -m "Update portfolio"
git push origin main
```

---

## Repository Structure (Case-Sensitive Paths)

GitHub Pages runs on case-sensitive Linux. Always keep asset filenames on disk and references in code **exact lowercase**:

- [`index.html`](./index.html): Main portfolio page (Hero showcase, filterable work grid, interactive NLE timeline breakdown, DJI D-Log M vs. Rec.709 color slider, toolkit, and contact section)
- [`resume.html`](./resume.html): Standalone editorial resume page with `@media print` A4 single-page styling
- [`assets/sushant-gonaka-resume.pdf`](./assets/sushant-gonaka-resume.pdf): Pre-rendered 1-page PDF linked from the `Download PDF` button on `resume.html`
- [`styles.css`](./styles.css): Warm editorial palette, typography, and responsive breakpoints (desktop, Windows laptop `1366x768`, iPad horizontal `1024x768`, iPad vertical `768x1024`, mobile)
- [`data/portfolio-config.js`](./data/portfolio-config.js): Single source of truth for bio, contact email, metrics, categories, 11 portfolio works, timeline segments, toolkit, specs, and experience
- [`js/app.js`](./js/app.js): DOM hydration, category filtering, hero carousel, Instagram `/embed/` modal player, before/after comparison slider, and contact form (`formsubmit.co/ajax` with `mailto:` fallback)
- [`assets/profile/`](./assets/profile): Cropped portraits and on-location photos (`sushant-face.jpg`, `sushant-bike.jpg`, `sushant-helmet-cam.jpg`, `sushant-night.jpg`)
- [`assets/reels/`](./assets/reels): Real work cover thumbnails (`reel-1-aksh.jpg`, `reel-2-aksh.jpg`, `reel-3-aksh.jpg`, `reel-4-thatredride.jpg`, `reel-5-shantanu.jpg`, `sakemuraa-1-cghz18tdexp.jpg`, `sakemuraa-2-ch2p6dcplay.jpg`, `shoot-1-dfiqetot4go.jpg`, `shoot-2-davshqhkmon.jpg`, `shoot-3-dz42tnkk9a0.jpg`, `shoot-4-dzao94pohzh.jpg`, `grade-raw-sunset.jpg`, `grade-final-sunset.jpg`)
- [`.github/workflows/pages.yml`](./.github/workflows/pages.yml): Static GitHub Pages deployment workflow
- [`.nojekyll`](./.nojekyll): Serves static assets directly without Jekyll processing
- [`AGENTS.md`](./AGENTS.md): Assistant conventions and project guardrails

---

## Design System & Visual Spec

- **Theme**: Warm stone editorial paper aesthetic
  - `--bg`: `#e2e0d8`
  - `--paper`: `#eceae3`
  - `--card`: `#f5f4ef`
  - `--ink`: `#121212`
  - `--muted`: `#4b4a45`
  - `--accent`: `#c9362b`
- **Fonts** (Google Fonts in `index.html` and `resume.html`):
  - Display headings: `Rubik` (uppercase, tight tracking)
  - Role accent: `Dancing Script`
  - Body text: `DM Sans`
  - Labels/technical tags: `JetBrains Mono`
- **Visual Rules**:
  - Use real photos from Sushant's shoots and cropped portraits instead of synthetic canvas animations.
  - Keep card and resume styling consistent (`info-card`, `project-card`, `software-pill`, `chip.solid` on `resume.html`).
  - Keep card thumbnail overlays minimal and clean.

---

## Decisions & Content Rules Established in This Project

Follow these editorial and UI decisions whenever updating the site so consistency stays intact:

1. **Creator Positioning & Location**:
   - Name: **Sushant Gonaka** (`sushantgonaka@gmail.com`)
   - Role: **Video Editor & Content Shooter**
   - Location: **Mumbai · Remote & On-Site**
   - Positioning: `9:16` Shorts/Reels as core strength, while also open to `16:9` YouTube videos, `4:5` social ads, motorcycle POV, and on-set shooting + post-production (`2+` years Adobe After Effects).
2. **Handles & Client Attribution**:
   - Always reference creator/client accounts by Instagram handle (`@akshyadavvv`, `@thatredride`, `@sushantgonakaa`, `@sakemuraa`) rather than client real names.
   - Brand-sponsored reels stay prominently ordered at the top (`OnePlus`, `Jawa / Yezdi Adventure`, `Kapiva Gold Resin`, `Minus One City Denim`).
   - `OnePlus`, `Jawa / Yezdi`, and `Kapiva` are credited as **Shot & Edited** by Sushant.
   - `Know Your Ride` is credited as `@akshyadavvv`'s series (keep resume summaries concise without long episode lists).
3. **UI & Copy Cleanups Already Applied**:
   - Avoid em-dashes and double hyphens in copy.
   - Header keeps a single `Contact` CTA (no duplicate `Hire Me` button).
   - Contact options use `Email Me` and form submission (no private phone number, no extra copy-email button, and no client profile links inside section `04`).
   - Hero frame uses clean `Prev` / `Next` controls without a `Safe Zones` toggle, without `Click frame to watch`, without `Built for fast playback on mobile & desktop`, and without `1080x1920 · 60fps` labels.
   - Reel thumbnails avoid extra `Reel · 9:16`, `After Effects`, and likes overlays.
4. **Cross-Device Optimization**:
   - Tested and tuned for desktop, Windows laptops (`1366x768`), iPad horizontal (`1024x768`), iPad vertical (`768x1024`), and mobile viewports with clean touch scrolling.

---

## Regenerating the 1-Page PDF Resume

If you edit `resume.html`, regenerate `assets/sushant-gonaka-resume.pdf` using headless Chromium/Chrome while running the local preview server so downloadable PDF output stays strictly 1 A4 page with exact preview colors and zero browser headers/footers:

```bash
python3 -m http.server 4179
```

In a second terminal (macOS Chrome path shown; adjust binary path on Windows/Linux):

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new \
  --disable-gpu \
  --no-pdf-header-footer \
  --print-to-pdf=./assets/sushant-gonaka-resume.pdf \
  http://localhost:4179/resume.html
```

Verify page count is `1` and file case matches `./assets/sushant-gonaka-resume.pdf`.

---

## Privacy & Git Safety Checklist

Keep this public repository safe when committing updates from any machine:

- Never commit API keys, OAuth tokens, `.env` files, SSH keys, or personal phone numbers.
- Keep `.DS_Store` and `Thumbs.db` excluded via `.gitignore`.
- Before pushing changes to `assets/` or `data/portfolio-config.js`, verify all asset paths match exact lowercase filenames on disk so GitHub Pages serves every image cleanly.

---

## Prompt to Continue This Chat on Another Machine

After cloning the repo on your new machine, open the folder in your editor/AI assistant and paste:

> Read `readme.md`, `AGENTS.md`, and `data/portfolio-config.js` first to load full context for Sushant Gonaka's portfolio (`https://sushantgonaka.github.io/sushantgonaka-portfolio/`). Keep all existing design rules, `@handle` conventions, case-sensitive lowercase asset paths, zero-dependency static architecture, and 1-page resume PDF setup intact. Here is what I want to update next: [describe your next change]
