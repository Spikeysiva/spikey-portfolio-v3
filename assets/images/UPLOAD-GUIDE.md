# Asset Upload Guide

## Hero 3D Props Frame Overlay

**File to upload:** `image_a416503d_2.png`  
**Save it as:** `public/assets/spikey-3d-props-overlay.png`

The PNG must have a **transparent background** (no white fill).  
Once placed at that path and pushed to `main`, it will render automatically as the
framing overlay around the portrait card — no code changes needed.

### Expected layout in the PNG
- Upper-left:  Ai · Ps · CorelDRAW balloon
- Upper-right: Ae · Pr · DaVinci Resolve aperture · colour swatches
- Lower edge:  pen tablet + iridescent paint wave + easel

### How the overlay is rendered
```
z-index: 5   (behind the flip card which sits at z-index: 10)
size:    160% of the card stage (bleeds outside on all sides)
centered on the card stage via top/left 50% + translate(-50%,-50%)
pointer-events: none   (clicks pass through to card & buttons)
animation: subtle 6s float (translateY 0 → -8px → 0)
```

## Portrait image

**File:** `public/assets/spikey-color-portrait.png`  ✓ Already committed.
