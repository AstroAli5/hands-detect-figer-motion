<div align="center">

# Hand Figure

**A glowing wireframe shape floats above your hand. Raise fingers to morph it, use your other hand to spin and resize it.**<br>
Runs entirely in your browser with your webcam — no install, no server, nothing uploaded.

[![Live demo](https://img.shields.io/badge/live_demo-open_in_browser-7dffb2?style=for-the-badge)](https://astroali5.github.io/hands-detect-figer-motion/)
[![Download](https://img.shields.io/badge/download-hand--figure.html-ffa05a?style=for-the-badge)](https://github.com/AstroAli5/hands-detect-figer-motion/releases/latest/download/hand-figure.html)

![MediaPipe](https://img.shields.io/badge/MediaPipe-hand_landmarker-0097a7?style=flat-square)
![Three.js](https://img.shields.io/badge/Three.js-r170-black?style=flat-square&logo=threedotjs)
![Vite](https://img.shields.io/badge/Vite-6-646cff?style=flat-square&logo=vite&logoColor=white)

<img src="docs/demo.gif" alt="Wireframe shape morphing from cylinder to line, frame, triangle prism, cube and pentagon prism" width="720">

</div>

## Try it

| | How | Needs |
|---|---|---|
| **Live** | Open the [live demo](https://astroali5.github.io/hands-detect-figer-motion/) and allow the camera | Internet |
| **Offline** | Download [`hand-figure.html`](https://github.com/AstroAli5/hands-detect-figer-motion/releases/latest/download/hand-figure.html) and double-click it | Nothing — the model is packed inside |
| **From source** | `npm install` then `npm run dev` | Node.js 18+ |

Chrome or Edge work best. Add `?demo` to the address to drive the shape with a synthetic hand, no camera needed.

## Controls

**Your first hand** is the lead: the shape hovers above it and follows it. The number of raised fingers picks the shape.

| Fingers | Shape | Colour |
|:---:|---|---|
| **0** — fist | Cylinder | ![](https://img.shields.io/badge/-%20%20%20-c8d8ff?style=flat-square) |
| **1** | Line | ![](https://img.shields.io/badge/-%20%20%20-7df9ff?style=flat-square) |
| **2** | Flat frame | ![](https://img.shields.io/badge/-%20%20%20-7dffb2?style=flat-square) |
| **3** | Triangular prism | ![](https://img.shields.io/badge/-%20%20%20-ffe66d?style=flat-square) |
| **4** | Cube | ![](https://img.shields.io/badge/-%20%20%20-ffa05a?style=flat-square) |
| **5** — open hand | Pentagonal prism | ![](https://img.shields.io/badge/-%20%20%20-ff6bd6?style=flat-square) |

**Your second hand** is the tool:

- **Pinch or close it** to shrink the shape, **open it** to grow it
- **Flick your index finger** to spin it — it keeps spinning on inertia
- **Twist your wrist** to roll it

> **Tip:** fast moves need a bright room. Webcams use longer exposures in dim light, so a fast hand turns into a blur the tracker can't follow. Face a lamp, and plug your laptop in — on battery, laptops often slow down the graphics chip.

## What's new in this fork

- **One-file offline build** — `npm run build:single` packs the app, the MediaPipe runtime and the hand model into a single HTML file that works when double-clicked (browsers block loading files next to a page opened from disk).
- **About 50% faster rendering in our tests** — the glow used to be a full-screen CSS blur and drop-shadow re-applied every frame; it is now a cheap halo drawn in WebGL.
- **No more freeze after fast moves** — a hand that was lost and reappeared far away used to be taken for a new second hand, freezing the shape for half a second.
- **Steadier tracking** — MediaPipe's default confidence thresholds keep following a blurred hand instead of dropping it.
- **Snappier follow** — the shape settles in 0.11 s instead of 0.36 s, and trails a hand moving at 1500 px/s by 75 px instead of 121 px.
- **English interface**, a live demo on GitHub Pages and a downloadable release.

## How it works

```
webcam ──► MediaPipe Hand Landmarker (GPU) ──► 21 landmarks per hand
                                                   │
        finger count · openness · pinch · twist ◄──┘
                         │
          One Euro filter (kills jitter, keeps fast moves sharp)
                         │
          spring physics (follow, scale, spin with inertia)
                         │
          Three.js fat lines + ghost trail + halo ──► screen
```

- `src/hands.js` — tracking, finger counting, gesture signals and which hand is which
- `src/main.js` — spring physics, rendering loop, `?demo` mode
- `src/figure.js` — the morphing prism, motion-blur ghosts and glow
- `src/filters.js` — One Euro filter

## Tuning

- `CFG` at the top of `src/main.js` — follow spring, hover height, scale range, spin
- Constants at the top of `src/hands.js` — gesture thresholds and tracking grace periods

## Build

```bash
npm install            # also fetches the MediaPipe runtime and hand model into public/
npm run dev            # local dev server
npm run build          # website in dist/ (what the live demo serves)
npm run build:single   # dist/hand-figure.html, one offline file
```

Pushing to `main` redeploys the live demo.

**Releasing** — any of these builds `hand-figure.html` and attaches it to the release:

- **Actions** tab → **Release** → **Run workflow**, enter a version like `1.0.1` (GitHub creates the tag)
- `git tag v1.0.1 && git push origin v1.0.1`
- Publish a release on the **Releases** page

Running it for a version that already exists rebuilds that release's file from its own tag.

## Credits

- Original project by **[Ramazan Ospan](https://github.com/Ramazanm1nd3R/hands-detect-figer-motion)** — the figure, gestures and physics are his work; this fork builds on it.
- [MediaPipe](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker) hand landmarker by Google (Apache 2.0) and [Three.js](https://threejs.org) (MIT).

The original repository has no license, so the original code remains all rights reserved by its author.
