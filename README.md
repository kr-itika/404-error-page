# Scuto — Animated 404 Experience

Responsive HTML/CSS/JavaScript implementation of the Scuto dinosaur-themed 404 page.

## Run locally
Run `python -m http.server 8000` in the project directory and open `http://localhost:8000`.

## Deploy to Vercel
Import this repository into Vercel. Choose **Other** as the framework preset, leave the build command empty, and set the output directory to `.`.

## Source files
- `index.html` — page structure and accessible content.
- `style.css` — desktop artboard proportions, responsive tablet/mobile reflow, layering and entrance animations.
- `script.js` — transparent video playback and fallback handling.
- `assets/dinosaur-transparent.webm` — keyed VP9 video with alpha (add the matching file from the review ZIP).
- `assets/dinosaur-fallback.webp` — original transparent dinosaur still (add the matching file from the review ZIP).

## Layout and animation
The dinosaur is an independent foreground video layer above the large 404 lettering. Its shadow is a separate soft ellipse below the character. The header, 404, supporting copy and footer entrances are recreated with CSS; Jitter is not required to run the website. The supplied clip is mirrored to match the right-facing dinosaur in the reference composition.

Desktop keeps the 1512 × 982 artboard ratio and scales to fit the viewport. At tablet and phone widths the layout reflows vertically instead of shrinking the desktop canvas, with centered dinosaur placement and readable text/button sizing.

## Asset note
The review ZIP contains the transparent WebM and original transparent dinosaur fallback. Place both files in `assets/` before deploying. The current GitHub connector can commit the text source files but does not provide a binary-file upload operation for the video/image assets, so those two media files are supplied in the ZIP rather than committed here.

The exact licensed Figma Hand font and original exported cloud image layers were not available as downloadable local assets in this build session. Kalam is used as a close web-font substitute and the sky/cloud treatment is CSS-based; swap in the original font and Figma exports when available for pixel-level matching.
