# Sushant Gonaka | Video Editor & Content Shooter Portfolio

Static portfolio and resume for **Sushant Gonaka**, hosted on **GitHub Pages** at `https://sushantgonaka.github.io/sushantgonaka-portfolio/`.

## Repository

- **GitHub**: https://github.com/sushantgonaka/sushantgonaka-portfolio
- **Live Site**: https://sushantgonaka.github.io/sushantgonaka-portfolio/
- **Resume**: https://sushantgonaka.github.io/sushantgonaka-portfolio/resume.html

## Project Structure

- [`index.html`](./index.html) — Main portfolio page (Hero showcase, filterable reel grid, NLE timeline breakdown, DJI D-Log M vs. Rec.709 color slider, toolkit, and contact section)
- [`resume.html`](./resume.html) — Print-ready editorial resume sheet
- [`assets/Sushant-Gonaka-Resume.pdf`](./assets/Sushant-Gonaka-Resume.pdf) — Pre-rendered 1-page PDF resume
- [`styles.css`](./styles.css) — Warm editorial theme & responsive breakpoints (desktop, iPad vertical/horizontal, mobile)
- [`data/portfolio-config.js`](./data/portfolio-config.js) — Config for bio, contact info, works, skills, and timeline notes
- [`js/app.js`](./js/app.js) — Rendering, filtering, Instagram `/embed/` modal player, color comparison slider, and inquiry form (`FormSubmit` + `mailto:` fallback)
- [`assets/reels/`](./assets/reels) & [`assets/profile/`](./assets/profile) — Local reel cover photos, DJI D-Log M / Rec.709 comparison stills, and Sushant's portraits
- [`.nojekyll`](./.nojekyll) — Ensures GitHub Pages serves static files directly

## Preview Locally

```bash
python3 -m http.server 4179
```

Open `http://localhost:4179` in your browser.

## Updating & Deploying to GitHub Pages

```bash
git add .
git commit -m "Update portfolio"
git push origin main
```

GitHub Pages automatically publishes updates from `main` / `/ (root)` to `https://sushantgonaka.github.io/sushantgonaka-portfolio/`.
