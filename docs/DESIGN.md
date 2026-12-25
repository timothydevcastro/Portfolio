# Design rules

"Through My Lens": a portfolio seen through a camera. Read this before changing how anything looks or moves.

## Colour
- Charcoal backgrounds, warm white `#faf7ef` text, lime `#bdff18` accent.
- On the landing screen, lime belongs to the eye tracker. Hover states and new controls there stay warm white, so nothing competes with it. The logo dot, availability line, scroll arrow and current page link are the existing exceptions.

## Type
- Anton for large headings, Arial for body text, monospace for small labels.
- `anton.woff2` holds Latin letters, common punctuation and simple arrows only. Rebuild it from `anton.ttf` if a heading needs another character.

## Motion
- One scroll moves one screen (`arrival.js`).
- The landing sequence is the head turn, then the zoom into the eye. Do not label it "scroll to zoom".
- Every animation needs a reduced-motion version.
- The other screens must not load while the portrait turns. They make it stutter.

## Images
- Use real captures of the projects. No generated stand-ins.
- The portrait is a set of transparent stills. Do not go back to a video: it showed a box around the figure.

## Safari
- Avoid CSS blur filters on text and SVG `url()` filters on images. Both have broken in Safari.
- Keep logo colours inside the SVG files.
