# SPIKEY V3 — Canonical image upload map

This is the single source of truth for supplying portfolio artwork. The image slots are already wired into the site. Upload a file using the exact path below and it will replace its illustrated/SVG fallback automatically; no HTML edits are needed.

Supported formats for the paths listed here: **JPG/JPEG, PNG or WebP**. Keep the exact filename and extension shown (.jpg) unless the site paths are updated too. Export sRGB images, keep important text/logos away from the edge, and retain your original master files locally.

## 1. Portrait — used on Home and About

| Exact path | What it replaces | Recommended export |
|---|---|---|
| assets/images/spikey-portrait-cutout.png | Home hero portrait and About portrait | Transparent PNG, approximately 900–1400 px tall; chest-up cutout works best |

This path already exists in the repository and is currently used by both pages. Uploading a replacement with the same name overwrites the existing artwork in Git.

## 2. Project artwork — used on Home, Projects and Gallery

Upload the eight project images to assets/images/projects/.

| Exact filename | Project |
|---|---|
| proj-product-packaging.jpg | Product Packaging |
| proj-event-poster.jpg | Event Poster Series |
| proj-promo-video.jpg | Promo Video Edit |
| proj-bloom-animation.jpg | Bloom Animation |
| proj-business-card.jpg | Business Card Identity |
| proj-tote-bag.jpg | Tote Bag Print Design |
| proj-social-campaign.jpg | Social Media Campaign |
| proj-brand-identity.jpg | Complete Brand Identity |

**Recommended export:** 1400 × 1000 px or larger, landscape 4:3 or 16:11, JPG/WebP, ideally under 500 KB per image. Keep typography, mockup edges and logos within a central safe area because card crops vary by screen size.

Each file feeds the matching card on the Home and Projects pages. Six of those same files are reused in the Gallery: Packaging, Event Poster, Business Card, Brand Identity, Bloom Animation and Social Media Campaign.

For projects with multiple views, the current card uses the base filename above. Additional views can be uploaded later as proj-product-packaging-02.jpg, -03.jpg, etc.; they will need to be added to that project's detail/lightbox content before they appear.

## 3. Lab artwork — used on the Home Lab strip

Upload five square experiments to assets/images/lab/.

| Exact filename | Lab panel |
|---|---|
| lab-checker.jpg | SPIKEY® Checker |
| lab-flow.jpg | Flow Experiment |
| lab-messy.jpg | Messy Experiment |
| lab-floral.jpg | Floral Experiment |
| lab-identity.jpg | SPIKEY Identity |

**Recommended export:** 1000 × 1000 px square, JPG/WebP, ideally under 350 KB each.

## 4. Already styled without image uploads

The Services page uses custom vector line icons, while the paper textures, torn edges, stickers, tape, navigation and layout are CSS/vector artwork. No image upload is required for those elements.

## Current fallback behaviour

- If a file is missing or cannot load, the existing SVG artwork remains visible.
- When a valid image loads, it hides the fallback automatically.
- Gallery lightbox and project details use the same uploaded image as the corresponding card.
- Do not upload website screenshots or placeholders as final portfolio work.
- Do not use client names, project descriptions, testimonials, ratings or claims unless they are accurate and approved for publication.

## Upload checklist

1. Export the files using the exact names and folders above.
2. Upload them into this repository under assets/images/.
3. Check the local preview at desktop and mobile widths.
4. Commit and deploy only after checking that the correct artwork appears in each slot.

The current project sprite assets/images/projects/project-sprite.webp is retained as a repository asset but is no longer the source used by the individual project cards.
