# Sushant Gonaka — Video Editor & Content Shooter Portfolio

A zero-dependency static portfolio built for **Sushant Gonaka**, showcasing his **9:16 short-form video editing**, **on-location content shooting**, **multi-format (`16:9` / `4:5`)** capability, and **Adobe After Effects** craft.

## Project Structure

- [`index.html`](./index.html) — Main portfolio page (Hero showcase, filterable reel grid, NLE timeline breakdown, DJI D-Log M vs. Rec.709 color slider, toolkit, and contact section)
- [`resume.html`](./resume.html) — Clean, print-to-PDF resume sheet linked directly from the portfolio
- [`styles.css`](./styles.css) — Dark cinema studio theme & responsive breakpoints
- [`data/portfolio-config.js`](./data/portfolio-config.js) — Single config file for bio, contact info, works, skills, and timeline notes
- [`js/app.js`](./js/app.js) — Rendering, filtering, Instagram `/embed/` modal player, color comparison slider, and inquiry form (`FormSubmit` + `mailto:` fallback)
- [`assets/reels/`](./assets/reels) — Local reel cover photos and DJI Action 5 Pro D-Log M / Rec.709 comparison stills

## Customizing Content

Edit [`data/portfolio-config.js`](./data/portfolio-config.js) to:
- Add direct `@sakemuraa` reel URLs (`https://www.instagram.com/reel/.../`) or swap cover images in `assets/reels/`
- Update `editor.resumeUrl` if you prefer linking an uploaded `.pdf` file instead of `./resume.html`
- Adjust `reels`, `toolkit`, or `experience` entries without touching HTML or CSS

## Preview Locally

```bash
python3 -m http.server 4179
```

Open `http://localhost:4179` in your browser.

## Deploying Live (Free Static Hosting)

Because there is no build step, you can deploy the `shortform-editor-portfolio` folder directly:
- **Netlify Drop**: Drag the `shortform-editor-portfolio` folder onto `app.netlify.com/drop`
- **Vercel / Cloudflare Pages / GitHub Pages**: Publish the folder root as static files
- **First Contact Form Test**: On the first live inquiry submission, check `sushantgonaka@gmail.com` to click FormSubmit's one-time activation link.
