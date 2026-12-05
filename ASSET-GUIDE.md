# SPIKEY V3 — Asset Guide

## Current state

The project cards and gallery panels currently use original inline SVG concept artwork. These graphics establish layout and art direction; they should not be described as completed client projects.

Replace the concepts with real work created by SPIKEY before presenting the portfolio as a final body of work.

## Recommended project exports

Use descriptive filenames in `assets/images/projects/`:

| Concept panel | Recommended filename |
|---|---|
| Product packaging | `packaging.webp` |
| Event poster series | `poster-series.webp` |
| Promo / video editing | `motion-edit.webp` |
| Bloom animation | `bloom-animation.webp` |
| Business card identity | `business-card.webp` |
| Tote bag graphic | `tote-graphic.webp` |
| Social media campaign | `social-campaign.webp` |
| Brand identity | `brand-identity.webp` |

These are naming recommendations, not claims that the corresponding client projects already exist.

## Export guidance

- Project and gallery card artwork: 1600 × 1200 px or larger, 4:3 landscape.
- Full-width case-study artwork: 1920 px wide or larger.
- Use WebP for web delivery where practical; use PNG when transparency is required.
- Keep typography legible at card size.
- Export each piece with consistent visual treatment and enough padding for responsive crops.
- Keep important logos, labels and text away from crop edges.

## How to replace a concept panel

1. Add the approved export under `assets/images/projects/`.
2. Find the matching `.proj-ph` or `.gal-ph` SVG in `index.html`, `pages/projects.html` or `pages/gallery.html`.
3. Replace the placeholder panel with an image element and descriptive alternative text.
4. Keep the image aspect ratio and card wrapper intact.
5. Check desktop, tablet and mobile crops.
6. Confirm that the title and description accurately describe the real artwork.

Example for an interior page:

```html
<img
  src="../assets/images/projects/packaging.webp"
  alt="Product packaging concept designed by SPIKEY"
  loading="lazy"
  width="1600"
  height="1200"
>
```

Use a path relative to the HTML page where the image is referenced.

## Hero portrait

The existing portrait reference is stored at:

`assets/images/spikey-portrait-cutout.png`

Keep the portrait recognizable and do not alter identity or facial features when preparing replacement crops. If the file is re-exported into another format, update every HTML reference to match the actual extension and format.

## Content integrity

Only publish client names when permission is available, and project outcomes, awards, ratings or testimonials when they can be verified. Do not present the current concept SVGs as client deliverables.
