<h1 align="center">Halo One</h1>

<p align="center">
  A scroll-driven 3D landing page for an imaginary pair of headphones.<br />
  Built with React, Three.js, GSAP and Framer Motion.
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-18-2b3bff?style=flat-square" />
  <img alt="Three.js" src="https://img.shields.io/badge/Three.js-r169-141a2e?style=flat-square" />
  <img alt="GSAP" src="https://img.shields.io/badge/GSAP-3-141a2e?style=flat-square" />
  <img alt="Framer Motion" src="https://img.shields.io/badge/Framer_Motion-11-141a2e?style=flat-square" />
</p>

Live: [https://halo-one-sandy.vercel.app/](https://halo-one-sandy.vercel.app/)

---

## What this is

Nimbus Audio does not exist, and neither do its headphones. The product is modelled from Three.js primitives (a bent torus, cylinders and rings), lit with an image based environment, and then turned, moved and recoloured as you scroll and click.

The point of the project is to show how the four libraries share the work without stepping on each other.

## Features

| Feature | How it works |
| --- | --- |
| Interactive 3D model | Procedural headphones in Three.js. The model tilts toward the pointer and changes finish from the swatches. |
| Scroll animation | One GSAP ScrollTrigger timeline moves and spins the model between sections. Text blocks reveal as they enter. |
| Page transitions | Framer Motion `AnimatePresence` wipes between the overview and the specs page. |
| Responsive layout | The model sits beside the copy on wide screens and above it on phones. The camera backs up on tall viewports. |
| Lazy loading | The 3D scene is a `React.lazy` chunk, and Three.js, GSAP and Framer Motion are split into their own bundles. |
| Performance | Pixel ratio capped at 2, rendering paused when the tab is hidden or the page is not the overview, and full cleanup on unmount. |
| Reduced motion | With `prefers-reduced-motion`, scroll scrubbing, bobbing, tilt, reveals and transitions are switched off and the model stays still. |

## Getting started

```bash
npm install
npm run dev
```

Then open the local address Vite prints. To make a production build:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  App.jsx      layout, hash routing, page transitions, lazy scene
  Home.jsx     sections, GSAP scroll timeline, finish picker
  Specs.jsx    second page used to show the transition
  Scene.jsx    Three.js renderer, model, lighting, render loop
  stage.js     shared model state and the colourway list
  styles.css   design tokens and layout
```

## How the pieces talk to each other

GSAP never touches Three.js directly. It animates a plain object in `stage.js` (`x`, `y`, `turn`, `zoom`) and the render loop in `Scene.jsx` reads that object every frame. React state only carries the selected finish, so scrolling never causes a re-render.

## Make it yours

- Change the finishes in `src/stage.js`.
- Change the scroll choreography in the timeline inside `src/Home.jsx`.
- Swap `build()` in `src/Scene.jsx` for a `GLTFLoader` call if you have a real model. Compress it with Draco and keep it under a few hundred KB.
