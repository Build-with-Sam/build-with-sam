# Build with Sam

Portfolio and client-acquisition site for Tochukwu Samuel Onwegba. Astro 7, static, deployed on Netlify.

## Run locally

```
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs dist/
```

## Deploy to Netlify

**Option A, drag and drop (fastest):** run `npm run build`, then drag the `dist` folder onto https://app.netlify.com/drop. (Netlify Forms needs a connected site; use option B for the demo-request form.)

**Option B, from GitHub (recommended):** push this folder to a GitHub repo, then in Netlify choose *Add new site → Import an existing project*. Settings are read from `netlify.toml`. After the first deploy:

1. *Site configuration → Change site name* → `buildwithsamuel` (or connect your domain).
2. *Forms* → enable form detection, then add an email notification for `private-demo`.
3. Update `site` in `astro.config.mjs` and the sitemap line in `public/robots.txt` if the URL differs from `https://buildwithsamuel.netlify.app`.

See `CLAUDE.md` for how content is organised and how to add case studies, industry pages and library items.
