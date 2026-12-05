# Image Upload Guide — SPIKEY® Portfolio V3

Drop your files into the folders below using the **exact filenames** shown.
Supported formats: **JPG, PNG, WEBP** (JPG/WEBP recommended for best performance).

The site shows rich illustrated placeholders until you add real images — just drop in the file and it replaces automatically.

---

## 1. Portrait (Hero section)

| File path | Usage |
|---|---|
| `assets/images/spikey-portrait-cutout.png` | Your B&W cutout photo inside the polaroid frame |

**Recommended size:** 440 × 586 px · PNG with transparent background works best

---

## 2. Project card images → `assets/images/projects/`

| Filename | Shows on card |
|---|---|
| `proj-product-packaging.jpg` | Product Packaging |
| `proj-event-poster.jpg` | Event Poster Series |
| `proj-promo-video.jpg` | Promo Video Edit |
| `proj-bloom-animation.jpg` | Bloom Animation |
| `proj-business-card.jpg` | Business Card Identity |
| `proj-tote-bag.jpg` | Tote Bag Print Design |
| `proj-social-campaign.jpg` | Social Media Campaign |
| `proj-brand-identity.jpg` | Complete Brand Identity |

**Recommended size:** 800 × 550 px (16:11 ratio)

---

## 3. Lab panel images → `assets/images/lab/`

| Filename | Lab panel |
|---|---|
| `lab-checker.jpg` | SPIKEY® Checker |
| `lab-flow.jpg` | Flow Experiment |
| `lab-messy.jpg` | Messy Experiment |
| `lab-floral.jpg` | Floral Experiment |
| `lab-identity.jpg` | SPIKEY® Identity |

**Recommended size:** 400 × 400 px (square)

---

## How replacement works

The `<img>` tag loads your file first. If the file is missing, the SVG placeholder underneath shows instead. No code changes needed — just add the file with the correct name and it appears automatically.

---

## To add more project cards

Copy any project card block in `index.html` and change:
- `data-proj` — unique ID
- `data-cat` — must match one of the filter button values
- `src` — path to your image
- `alt` and `aria-label` — description
- `.proj-card__title` — display name
- The placeholder SVG inside `.proj-ph` — customise or simplify
