# SPIKEY V3

SPIKEY V3 is a static, multi-page portfolio for a graphic designer and visual creator.

## Design direction

**Dark editorial × creative scrapbook.** The site pairs a charcoal, dotted outer canvas with warm cream paper panels, torn edges, layered card shadows, paper tape, expressive display typography, and yellow / pink accents.

The public-facing brand is **SPIKEY**.

## Pages

- `index.html` — homepage, profile, expertise, project previews, Experiment Lab, Creative Toolbox and process
- `pages/about.html` — profile, work history, education and software skills
- `pages/projects.html` — project categories and detail modal
- `pages/services.html` — 12 service categories
- `pages/gallery.html` — visual gallery with keyboard-accessible lightbox
- `pages/contact.html` — contact details, social links and email-client form

## Project structure

```
spikey-portfolio-v3/
├── index.html
├── pages/
│   ├── about.html
│   ├── projects.html
│   ├── services.html
│   ├── gallery.html
│   └── contact.html
├── css/spikey.css
├── js/
│   ├── spikey.js
│   └── interior.js
├── assets/images/
├── artifacts/screenshots/
│   └── capture-final.js
├── scripts/validate-site.js
├── ASSET-GUIDE.md
└── .github/workflows/site-quality.yml
```

## Run locally

This is a zero-build static site. No framework or package installation is required to view it.

From the repository root:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

You can also use VS Code Live Server or another static file server.

## Quality checks

Run the dependency-free repository validator:

```bash
node scripts/validate-site.js
```

Check shared JavaScript syntax:

```bash
node --check js/spikey.js
node --check js/interior.js
```

GitHub Actions runs these checks on pushes to the existing V3 working branch and pull requests targeting `main`.

## Browser screenshots and interaction checks

The browser capture script uses Playwright. Install it locally only when you want to run browser QA:

```bash
npm install --no-save playwright
npx playwright install chromium
node artifacts/screenshots/capture-final.js
```

It captures desktop (1440px), tablet (768px) and mobile (390px) views of all six pages. GitHub Actions installs Playwright, runs navigation, keyboard focus, project filtering, project modal, gallery lightbox and contact-form checks, and uploads the generated screenshots as a workflow artifact.

Screenshot files already in `artifacts/screenshots/final/` may be from an earlier version. Regenerate them after code changes; do not treat older captures as current QA evidence.

## Portfolio artwork status

The project and gallery panels currently contain concept SVG artwork to establish layout and art direction. They are not presented as verified client case studies. Replace them with real, approved portfolio exports before public launch. See [ASSET-GUIDE.md](ASSET-GUIDE.md).

Do not invent clients, awards, project counts, ratings, testimonials or business outcomes. Add those only after they are verified.

## Contact form

The contact form uses a `mailto:` link to open the visitor's default email app with a prepared message. It does not submit to a server or store enquiries. A real form backend would need a separately selected provider and explicit configuration.

## Safety and deployment

- This repository is separate from `spikey-portfolio-v2`.
- Do not copy V2 production credentials, `.env` files, Supabase secrets or deployment settings into V3.
- Do not deploy over or modify the V2 site.
- Keep work on the existing V3 branch and existing PR unless the repository owner chooses a different workflow.
- Do not merge the current PR until its divergence from `main` has been reviewed and safely reconciled.
