# Build with Sam: portfolio & client-acquisition site

Portfolio for Tochukwu Samuel Onwegba ("Sam"), AI automation engineer. Used mainly as an outreach link: it must show proof, then make **Book a call** (Calendly) or **WhatsApp** the obvious next step. Static Astro 7 site, deployed on Netlify.

## Commands

Node is a portable install at `C:\Users\DELL\tools\node` (on the user PATH).

```
npm run build                         # build to dist/
astro dev --background                # dev server; manage with astro dev stop|status|logs
npm run preview                       # serve dist/
python scripts/sync-library.py        # refresh Systems Library from the Google Sheet
python scripts/sync-library.py --offline   # use _source/workflows-sheet.xlsx if Google refuses the download
```

`sync-library.py` needs `ffmpeg` on PATH to convert diagrams to WebP (installed via winget under `%LOCALAPPDATA%\Microsoft\WinGet\Packages\Gyan.FFmpeg…`).

## Where things live

| What | Where |
|---|---|
| Brand, Calendly, WhatsApp number, nav | `src/data/site.ts` |
| Portfolio categories (from the sheet) + label names | `src/data/categories.ts` |
| Case studies (one Markdown file each) | `src/content/work/*.md` |
| Industry landing pages (outreach links) | `src/content/solutions/*.md` → `/solutions/<file>` |
| Systems Library data (generated, don't hand-edit) | `src/data/library.json` |
| Library per-item overrides (e.g. community templates) | `src/data/library-overrides.json` |
| Receptionist replay scenarios | `src/data/receptionist.ts` |
| Schemas for all of the above | `src/content.config.ts` |
| Design tokens + shared styles | `src/styles/global.css` |
| Images / video | `public/images`, `public/library`, `public/video` |

## Adding content

- **Case study:** copy an existing file in `src/content/work/`, keep the frontmatter shape (the build fails on schema errors). Put images in `public/images/work/`. `featured: true` + `order` controls the homepage selection.
- **Industry page:** copy a file in `src/content/solutions/`, set `categories` (pulls matching case studies and library items automatically), `excludeItems` for off-topic library codes, and a `whatsappText` so messages arrive with context. Add it to `solutionsNav` in `src/data/site.ts`.
- **Library item:** add a row to the Google Sheet, run the sync, rebuild.
- **Mark an n8n community template:** in `src/data/library-overrides.json` add `{"WF-17": {"origin": "community"}}`, or `{"WF-17": {"hidden": true}}` to hide it. Re-run the sync.

## Rules that matter (from the client)

- **Never misrepresent.** Labels: *Client project* (delivered work), *Sanitized rebuild* (delivered logic, synthetic data), *Demo build* (purpose-built), *Adapted n8n template* (community origin). Never attach metrics or claims to demos. Don't invent numbers, clients, regions or response-time promises.
- **No live voice calls on the site** (no phone numbers or voice-platform cost). Demos are replays; the CTA is "Request a private demo" via WhatsApp.
- **No Upwork profile on the site.**
- **Design:** warm paper (`--paper #f4f2ec`), near-black ink, one accent (`--signal #b9531f`) reserved for system activity and primary buttons. Dark "console" panels for system surfaces. Geist / Geist Mono / Instrument Serif italic (quotes only). No gradients, glow, glass, stock or AI-generated imagery, logo walls, parallax or floating chat bubbles. Motion only shows data moving and must respect `prefers-reduced-motion`.
- Outcome first, tools second: tools appear as "Built with" chips, never as the headline.

## Netlify

`netlify.toml` sets the build (`npm run build` → `dist`, Node 24) and cache headers. The demo-request form on `/start` uses Netlify Forms (`data-netlify="true"`), so submissions appear in the Netlify dashboard; add an email notification or an n8n webhook there. Update `site` in `astro.config.mjs` and `public/robots.txt` when the custom domain is connected.
