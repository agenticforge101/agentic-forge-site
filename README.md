# Agentic Forge — Website

Live site: [agenticforge.com.au](https://www.agenticforge.com.au)

## Stack & Hosting

- **Code:** Static site: `index.html` plus plain CSS and JS in `assets/` (no framework, no build step).
- **Repo:** GitHub — connected directly to Vercel.
- **Hosting:** Vercel. Every push to the main branch on GitHub auto-deploys.
- **Domain:** `agenticforge.com.au` — custom domain connected via Vercel's Domains tab. DNS is pointed at Vercel's nameservers/records (check Vercel → Project → Settings → Domains for exact A/CNAME records if it ever needs re-pointing).

## How to deploy a change

1. Edit `index.html` (words and structure) or `assets/css/site.css` (look) locally, or directly on GitHub.
2. Commit and push to the main branch.
3. Vercel auto-builds and deploys — check the **Deployments** tab in the Vercel dashboard for status (green = live, red = failed).
4. Changes go live at the domain automatically within a minute or two once the deploy is green.

## How to check if the site is healthy

- Open [vercel.com/dashboard](https://vercel.com/dashboard) → the Agentic Forge project → **Deployments** tab.
- Green check = live and working.
- Red X = build failed — click into the deployment to see the error log.
- Visit the live domain in an incognito window to confirm what's actually published (avoids cache confusion).

## Current site structure (as of January 2027)

The homepage sells Mira. Rownak's technical background lives on `portfolio.html`.

- `index.html`: the sales copy, booking destination, metadata and structured data.
- `assets/css/site.css`: shared light theme, layout and typography.
- `assets/js/site.js`: mobile menu, booking links, demo playback and old portfolio anchors.
- `assets/fonts/`: local Archivo and DM Sans, with licences.
- `assets/img/`: Rownak’s web portrait and three chapter stills.
- `assets/mira.svg` and `assets/og-mira.jpg`: favicon and social share image.
- `media/`: full-length H.264/AAC demos and poster images. Keep `preload="none"`.

Homepage order: hero (`#top`), business types, demos (`#mira`), call steps (`#how`), AI disclosure, pricing (`#pricing`), FAQ, About (`#about`), contact (`#contact`) and footer. Outreach emails link directly to `#mira`, so keep that ID.

### When the remaining details are ready

- Search `index.html` for `BOOKING URL`. Change only the contact button's `href` to the full Cal.com event URL. All other Book links inherit it; without JavaScript they jump to that button. Keep the footer email separate.
- The footer comments mark where to add the verified ABN and live Mira test number. Do not repurpose Rownak's phone number.
- Insert the short plumber demo at the comment after the flooring example. Include a poster, captions, duration and matching owner summary. Keep the flooring call first and update the demo count in the caption.
### If a price or term changes

The offer is written in several places. Change all of them together:
- the line under the main button in the hero
- the "What it costs" section
- the answers in "Good questions"
- the `description`, `og:description` and `twitter:description` tags in `<head>`
- the `offers` block in the structured data in `<head>`

### Preview on your own computer

Run `python -m http.server 4173` in this folder, then open `http://localhost:4173`.

## Known issues / TODO

- [x] Mobile navigation, portrait, share cards and green favicon.
- [x] Separate technical portfolio with a return link to About.
- [ ] No `/privacy` page — needed once the site collects any emails via a form.

## Notes to self

- Domain registrar: [fill in — e.g. GoDaddy / VentraIP / Crazy Domains].
- If domain ever stops resolving: check DNS records in the registrar match what Vercel's Domains tab expects.
- This README exists so I stop forgetting my own stack setup.
