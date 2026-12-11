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
| `assets/css/site.css` | The page's visual language, shared with Cortexa's site: 12-column sheet, hairline rules, Bricolage Grotesque display type, Instrument Serif italic accents, one signal colour. Every label is at least 15px and in sentence case. The `ks-*` type classes are sized for the editor, so they are used only inside the hero preview |
| `assets/css/demo.css`, `assets/js/demo.js` | The hero preview: layout switch, step selection, auto-zoom and blur toggles |
| `assets/fonts/` | Instrument Sans, JetBrains Mono, Bricolage Grotesque and Instrument Serif, self-hosted (OFL-1.1, latin subset) |
| `vercel.json` | Vercel config: static site, strict CSP, HSTS |
| `og.png`, `favicon.svg`, `robots.txt`, `sitemap.xml`, `404.html` | Sharing and SEO |

## Rules (from the app repo's DESIGN.md and CLAUDE.md)

- Change `DESIGN.md` first, then both copies of the tokens.
- Flat surfaces and 1px hairlines; no shadows, gradients or glass in the page chrome.
- In the product preview, Safety Orange only for the playhead, status dots and click ripples, and Blueprint Cobalt only for typing focus brackets, click rings and zoom block bars. The marketing page around it also uses Safety Orange as its signal colour (ticker band, accent words, the closing section), matching Cortexa's site.
- Fonts and assets are self-hosted. No analytics or tracking scripts.
- Copy is direct and technical. Only describe features that exist or are listed in the pricing tiers.

## Deploy

Vercel: the project is linked to this repo; every push deploys. `vercel.json` sets no framework and no build step.

The page links to `/pricing.html`, `/license.html`, `/privacy.html` and `/terms.html`, which come from the app repo's `apps/web` site. Both need to be served on keysorai.com (for example, deploy `apps/web` with its pricing page as `pricing.html` alongside this page).
