# SPIKEY V3 — V2 visual reference reconstruction

A complete redesign of the SPIKEY graphic design portfolio.

## Design direction

**Dark Grunge Editorial × Creative Scrapbook** — dark textured surfaces, warm cream paper panels (`#F3E5C5`), torn-paper collage details, bold editorial typography (Permanent Marker / Bebas Neue), hot-pink (`#FF006B`) and golden-yellow (`#FFD400`) accents, and responsive layouts that work from 375 px to 1440 px.

## Safety

This repository is **independent of `spikey-portfolio-v2`**. Do not copy production secrets, `.env` files, Supabase credentials, or deployment configuration into this repository. Production integrations and deployment require a separate review and explicit approval.

---

## Project structure

```
spikey-portfolio-v3/
├── index.html                # Homepage
├── pages/
│   ├── about.html            # About page
│   ├── projects.html         # Projects grid + filter
│   ├── services.html         # Services detail + process
│   ├── gallery.html          # Masonry gallery + lightbox
│   └── contact.html          # Contact form + FAQ
├── css/
│   ├── design-system.css     # Tokens, utilities, a11y, reduced-motion
│   ├── nav.css               # Navigation (desktop + mobile)
│   ├── hero.css              # Hero section
│   └── sections.css          # All other sections
├── js/
│   └── main.js               # Nav, reveal, search overlay, contact form
└── assets/
    ├── images/               # ← Add your images here (see below)
    └── fonts/                # (not used — fonts loaded from Google Fonts)
```

---

## Running the site

This is a **zero-dependency static site** — no build step, no npm install.

### Locally

Open `index.html` directly in your browser, **or** serve it with any static file server to avoid CORS issues with `fetch()` or service workers:

```bash
# Python (built into macOS and most Linux)
python3 -m http.server 8080
# then open http://localhost:8080

# Node.js (if installed)
npx serve .

# VS Code — use the Live Server extension
```

### Deploying

The site works with any static host:

| Host | Command / method |
|------|-----------------|
| **GitHub Pages** | Push branch → Settings → Pages → select branch + `/` root |
| **Netlify** | Drag-and-drop the folder onto netlify.com/drop |
| **Vercel** | `npx vercel` in the project folder |
| **Cloudflare Pages** | Connect repo, build command: *(none)*, output: `/` |

No environment variables or server-side code required.

---

## Images you need to supply

The design uses `<img>` elements with graceful `onerror` fallbacks. Until the files below are added to `assets/images/`, the site shows labelled placeholder blocks.

| File | Used in | Notes |
|------|---------|-------|
| `spikey-hero.webp` (or `.png` / `.jpg`) | Hero (index), About | Portrait photo, chest-up, ideally on a plain/transparent background. The CSS applies `grayscale(100%) contrast(1.1)` over the hot-pink blob. |
| `project-brand-identity.jpg` | Home → Projects grid | Real project screenshot/export |
| `project-packaging.jpg` | Home → Projects grid | Real project screenshot/export |
| `project-video.jpg` | Home → Projects grid | Real project screenshot/export |
| `project-social.jpg` | Home → Projects grid | Real project screenshot/export |
| `project-poster.jpg` | Home → Projects grid | Real project screenshot/export |
| `project-motion.jpg` | Home → Projects grid | Real project screenshot/export |

The projects page (`pages/projects.html`) and gallery page (`pages/gallery.html`) also use SVG art-direction placeholders that should be replaced with real work once exported.

---

## Content to verify / fill in

| Item | Location | Status |
|------|----------|--------|
| Project names, clients, descriptions | `pages/projects.html` | Marked with placeholder text — fill in real work |
| Gallery images | `pages/gallery.html` | SVG placeholders — replace with actual exports |
| Stats / numbers | `index.html` stats bar | Generic figures only — add verified numbers |
| Fiverr badge / rating | Anywhere | Not included — add once verified |
| Social profile URLs | All pages | Using `spikeysiva` handle — confirm all are correct |

---

## Contact form

The form uses a **`mailto:` link** that opens the visitor's default mail client pre-filled. This is intentional:

- No backend, no API key, no fake success state.
- If you want server-side delivery (so the form works without a mail client), integrate a service like [Formspree](https://formspree.io), [EmailJS](https://www.emailjs.com), or [Web3Forms](https://web3forms.com) — all have free tiers and require only a few lines of JS.

To switch, replace the `mailto:` block in `js/main.js` inside `initContactForm()` with a `fetch()` call to your chosen service.

---

## Accessibility

- Skip-to-content link on every page
- `aria-current="page"` on active nav links
- `aria-label` on icon-only buttons and links
- `role="dialog" aria-modal="true"` on the mobile menu and search overlay
- `prefers-reduced-motion` — all animations and transitions are disabled
- Minimum 44 × 44 px touch targets on interactive elements
- `tabindex="-1"` on `#main-content` for skip-link focus

---

## Browser support

Targets evergreen browsers (Chrome, Firefox, Safari, Edge). Uses:
- CSS custom properties
- CSS `clamp()` and `grid`
- `IntersectionObserver`
- `prefers-reduced-motion`

No polyfills provided. IE 11 is not supported.
