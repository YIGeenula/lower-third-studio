# LowerThird Studio

A free, browser-based animated lower third and subscribe overlay builder for creators. Design custom overlays for YouTube, Twitch, Kick, Instagram, TikTok, X/Twitter, Discord, Spotify, GitHub, and custom brands — then export clean transparent HTML or a live OBS Browser Source link in one click.

## Features

- **10 Platform Presets** — Auto-applies icons, button labels, secondary actions (bell/heart), and brand colors.
- **6 Quick Themes** — Obsidian, Neon Cyber, Glass Light, Sunset Fire, Emerald, and Minimal.
- **Full Content Controls** — Editable display name, subtitle/handle, CTA & clicked text, drag-and-drop avatar upload, 4 avatar shapes, and verified badge styles.
- **Visual Styling** — 5 card styles (Pill, Rounded, Broadcast Bar, Glassmorphism, Neon Outline), 7 Google Fonts, 7 stage positions, scale & glow sliders, and custom color pickers.
- **Animation & SFX** — 5 entry animations, 3 cursor styles, spark/confetti particles, synthesized Web Audio click & bell sounds, speed & hold duration controls, and a **Surprise Me** randomizer.
- **OBS & Web Export** — Download standalone transparent HTML, copy a clean `?obs=1` Browser Source link, copy an `<iframe>` embed, or export/import JSON presets.
- **SEO & Analytics Ready** — Includes `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, Open Graph/Twitter cards, Schema.org JSON-LD, and Google Tag Manager.

## Files

- `index.html` / `home.css` — Landing website with live preview and template links.
- `studio.html` / `style.css` / `script.js` — Full interactive LowerThird Studio editor.
- `avatar.jpg` — Default profile picture.
- `robots.txt` / `sitemap.xml` / `manifest.webmanifest` — Search engine & PWA configuration.

## Quick Start

1. Open `index.html` in your browser (or deploy the folder directly to **GitHub Pages**, **Netlify**, or **Vercel** — no build step required).
2. Click **Open Studio** or any template card to launch `studio.html`.
3. Customize your overlay and export via the **Export** tab.

## Keyboard Shortcuts (Studio)

- `H` — Toggle Editor UI (clean recording mode)
- `R` — Replay animation
- `Ctrl + S` — Export JSON preset

## Deployment Note

After deploying to your domain, replace `https://lowerthirdstudio.vercel.app/` with your real URL in `index.html`, `studio.html`, `robots.txt`, and `sitemap.xml`, then submit `sitemap.xml` in Google Search Console.
