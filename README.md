# SCUTO — Animated 404 Experience

Current Scuto React + TypeScript + Vite source is synced on this branch.

## Run locally
```bash
pnpm install
pnpm dev
```

## Production build
```bash
pnpm build
```

## Vercel
- Framework: Vite
- Root directory: repository root
- Build command: `pnpm build`
- Output directory: `dist`

## Responsive viewport fitting
The desktop design uses a 1512 × 982 reference artboard. Its shared scale factor is the smaller of the viewport-width and viewport-height ratios, so short laptop viewports scale the complete desktop composition down instead of clipping the top.

The original design styling, cloud layers, logo pieces, shadows, typography, animation timings, and foreground dinosaur layer are otherwise retained.

## Media assets
The full uploaded project archive includes the original raster assets, video and audio. They are supplied in the accompanying review ZIP because the GitHub connector available in this session can commit text files but cannot upload binary files directly. Copy the contents of `public/` from that ZIP into this repository before building. The app expects `public/assets/` and `public/dino-growl.mpeg`.
