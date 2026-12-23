# SCUTO — 404, but make it a little less boring. 🦖

Most 404 pages just say *“Page not found”* and leave it there. I wanted this one to feel like something had actually happened.

So, meet Scuto: the little dinosaur who got a bit too hungry and ate the internet.

[**Live website →**](https://scuto-kappa.vercel.app)

---

## Where the idea came from

The idea started with something familiar: that little dinosaur that appears in the browser when the internet goes down. I liked how a frustrating moment had been turned into a tiny game, and it got me thinking — why should a 404 page feel like a dead end?

I started sketching a different kind of error page: what if the dinosaur was the reason the page disappeared?

That became the story behind **“NOM NOM!! I ATE the internet…”**. Instead of a plain error message, I wanted the page to have a character, a bit of humour, and a clear way to head back home.

---

## A look at the process

I began with the visual direction and layout in **Figma**. I paid attention to the small things as I built it: the cloud layers in the background, the spacing around the 404, the dinosaur sitting in front of the numbers, the soft shadow underneath it, and the typography and button details.

The dinosaur needed to feel like a character, not just an image placed on a page. I worked on the character visuals and background assets, refined the images, and explored AI-assisted video generation to get a movement that felt closer to the plush dinosaur I had in mind. I then brought those pieces together in the webpage and worked on keeping the animation, text reveals, and sound in sync.

It took a fair bit of iteration to get the layers and timing to feel right — especially making sure the dinosaur stays in the foreground.

---

## What went into it

| Area | Tools and technologies |
| --- | --- |
| Design and layout | Figma |
| Image refinement | Adobe Photoshop, Upscayl |
| Character animation experiments | Runway, Hailuo AI |
| Front end | React, TypeScript, Vite |
| Styling and motion | Tailwind CSS, CSS animations |
| Visual assets | PNG, SVG, WebM |
| Video and audio handling | HTML video, Canvas-based frame processing, audio controls |
| Development support | Codex and AI-assisted coding tools |

AI tools helped me explore visual directions and speed up some iterations. They were part of the process, not the idea itself — the concept, design decisions, visual details, and the way everything comes together are what I wanted to get right.

---

## Details I wanted to get right

- **The dinosaur stays in front.** It should overlap the 404, not disappear behind it.
- **The background has depth.** The cloud images use separate layers and opacity rather than one flat backdrop.
- **The little details matter.** The logo, typography, shadows, button styling, and spacing are all part of the design.
- **The animation has a sequence.** The header, 404, message, and home button appear in a deliberate order.
- **It should adapt to the screen.** The desktop composition uses a shared scale based on the available width and height, with a more flexible layout on smaller screens.
- **There is a little sound, too.** The dinosaur audio follows the video and can be muted.

---

## Run it locally

You'll need Node.js and pnpm.

```bash
pnpm install
pnpm dev
```

To create a production build:

```bash
pnpm build
pnpm preview
```

## Deploy on Vercel

The project uses Vite.

- **Framework preset:** Vite
- **Root directory:** repository root
- **Build command:** `pnpm build`
- **Output directory:** `dist`

---

## A little note

Scuto started as a small idea to make an ordinary error screen feel more human. It turned into a project where I got to bring together interface design, image editing, animation, and front-end development — and, more importantly, learn how much difference the small details can make.

Thanks for scrolling this far. Hope the dinosaur made you smile. 🦖
