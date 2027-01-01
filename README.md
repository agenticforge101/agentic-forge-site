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

The site is one page that leads with Mira, the AI receptionist.

Files:
- `index.html`: all the words, the meta tags and the structured data.
- `assets/css/site.css`: all the styling. Colours, fonts and spacing are set once at the top.
- `assets/js/site.js`: the phone menu, the video play buttons and the "Watch from 0:14" links. The page still works without it.
- `assets/fonts/`: Archivo and DM Sans, hosted here (licences alongside).
- `assets/img/`: the three stills used in "What happens when you can't pick up".
- `assets/og-mira.jpg`: the picture shown when the link is shared.
- `media/`: the two demo videos and their poster images.

Sections, top to bottom (the `id` is what links point to):
- Hero, "Never miss another call." (`#top`)
- The two demo videos (`#mira`). Outreach emails link here, so keep this id.
- What happens when you can't pick up, three steps (`#how`)
- "Just so you know, I'm an AI.": what Mira does and what she won't do
- Who Mira is for: trades, car workshops, flooring showrooms, real estate
- What it costs (`#pricing`)
- Good questions
- Who's behind Mira (`#about`): past builds, evaluation work, research, skills
- Contact (`#contact`) and footer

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

- [x] Mobile nav: fixed. Small screens get a Menu button.
- [x] Open Graph / social share tags: added, with a preview image.
- [x] Favicon: referenced in `<head>` (still the older dark "RD" mark, which no longer matches the new colours).
- [x] Footer links: email, LinkedIn and X.
- [x] About: now a section on the page (`#about`) rather than a separate page.
- [ ] A real photo of Rownak in "Who's behind Mira" would help trust.
- [ ] No `/work` page — no case studies. The page summarises past builds without client names.
- [ ] No `/contact` page — the buttons are `mailto:` and `tel:` links.
- [ ] No `/privacy` page — needed once the site collects any emails via a form.

## Notes to self

- Domain registrar: [fill in — e.g. GoDaddy / VentraIP / Crazy Domains].
- If domain ever stops resolving: check DNS records in the registrar match what Vercel's Domains tab expects.
- This README exists so I stop forgetting my own stack setup.
