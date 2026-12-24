# THAMARA — Heritage Silk House

An interactive one-page silk saree showroom inspired by the design structure and build notes in [`alagappan567/aruvi-saree`](https://github.com/alagappan567/aruvi-saree).

> **Demo brand:** THAMARA, its "Estd 1948" heritage line, product names, and prices are invented for showcase purposes. Nothing is persisted and no payments are processed.

## Sections

1. **Opening**: Stitched scalloped crest SVG, staggered wordmark, 1948 reel counter, lotus seal stamp, and falling WebGL crimson silk curtain with a `Skip` button.
2. **Floating Pill Menu**: Sliding gold active-section pill, scroll progress hairline, auto-hide on scroll down, live Wishlist/Bag badges, Store Visit modal, and mobile full-screen drawer.
3. **Hero — Hanging Shot Silk**: Shared WebGL/GLSL two-thread shot-silk shader (with Canvas 2D fallback) mixing warp/weft thread colors by fold slope, gold zari border, 8 silk swatches, and thick rolling fold-wipe transitions.
4. **Six Moods**: Six golden temple arches with pleated silk curtains conserving pleat density as they open.
5. **Try the Look**: Eight styled looks in depth perspective with 6 pieces each; hover/hold any piece to zoom onto that accessory, or add the full look at 10% off.
6. **The Muse**: Dark theatre featuring a curved silk ribbon with 10 woven photographic panels.
7. **Find Your Forever Saree**: 42 curated sarees on an endless wheel arc with weave/colour/price filters that disable empty combinations.
8. **The Rack**: 25 pieces hanging on wooden hangers with spring-pendulum sway physics and off-rail Front/Back + size inspection modal.
9. **Silk, in Motion**: Drifting strip of 5 upright reels with a full-screen Stories viewer.
10. **The Bridal Collection**: Granite temple corridor with cursor flame illumination, glowing marigold arch, and 7 interactive brass lamp buttons.
11. **The Loom**: Interactive canvas handloom where every woven row remembers which silk was active when thrown. Pick Border, Body, and Pallu to finish and lift the saree off the beam (10% bundle discount).
12. **Footer & Jelly Ribbon**: Matching maroon WebGL silk footer with stitched gold wordmark, newsletter signup, links, and a persistent pointer-reactive scrolling ribbon.

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

To re-run the image cutout/recolor pipeline (uses `sharp`):

```bash
node scripts/prepare-images.mjs
```

## Tech Stack

- **React 19 + TypeScript + Vite 6**
- **WebGL / GLSL** shared shot-silk shader with Canvas 2D fallback
- **HTML5 Canvas** for the Muse ribbon and interactive handloom
- **sharp** for studio background removal and fabric-only HSL colorway processing
