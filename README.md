# keysorai.com landing page

Static landing page for [Keysor](https://github.com/khanArham0029/keysor), the local-first browser recorder that turns one recording into an auto-zoom video and a step-by-step SOP guide.

Plain HTML, CSS and a small script: no build step, no dependencies, no third-party requests.

## Run locally

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080.

## Layout

| Path | Contains |
| --- | --- |
| `index.html` | The page, including the interactive editor preview in the hero |
| `assets/css/tokens.css` | Design tokens copied from the app repo (`packages/ui/src/tokens-base.css`, which implements `DESIGN.md`) |
| `assets/css/site.css` | Page layout and the marketing type sizes (`--lp-*`), the only values `DESIGN.md` doesn't define |
| `assets/css/demo.css`, `assets/js/demo.js` | The hero preview: layout switch, step selection, auto-zoom and blur toggles |
| `assets/fonts/` | Instrument Sans and JetBrains Mono, self-hosted (OFL-1.1, latin subset) |
| `vercel.json` | Vercel config: static site, strict CSP, HSTS |
| `pricing.html`, `terms.html`, `privacy.html`, `refunds.html` | Pricing and legal pages (Paddle website review). Served without `.html` (`cleanUrls`) |
| `og.png`, `favicon.svg`, `robots.txt`, `sitemap.xml`, `404.html` | Sharing and SEO |

## Rules (from the app repo's DESIGN.md and CLAUDE.md)

- Change `DESIGN.md` first, then both copies of the tokens.
- Flat surfaces and 1px hairlines; no shadows, gradients or glass in the page chrome.
- Safety Orange only for the playhead, status dots and click ripples. Blueprint Cobalt only for typing focus brackets, click rings and zoom block bars.
- Fonts and assets are self-hosted. No analytics or tracking scripts.
- Copy is direct and technical. Only describe features that exist or are listed in the pricing tiers.

## Deploy

Vercel: the project is linked to this repo; every push deploys. `vercel.json` sets no framework and no build step.

Checkout is not wired yet: the buy buttons on `/pricing` explain that checkout opens at launch. The Paddle checkout and license pages live in the app repo (`apps/web`); when they go live, either serve them on this domain or move the Paddle.js checkout onto `/pricing` here. Prices on the site must match the Paddle catalog ($5/month, $36/year, $49 lifetime).
