# Cube Compass

Mobile-friendly 3×3 Rubik’s cube solver and learning companion built with Vite and cubejs.

## Run

```sh
npm ci
npm run dev
```

Open the URL Vite prints. For production: `npm run build`, then serve `dist/` as static files. `npm run preview` previews a production build locally.

## Features

- Paint all six faces using a labeled, accessible cube net with locked centers.
- Validate sticker counts, cubie identity, edge/corner orientation and permutation parity.
- Solve valid states with cubejs’s Kociemba two-phase solver in a Web Worker.
- Step forward/back, jump to a move, or play with adjustable speed.
- Generate legal random states and practice sequences from the supplied diagrams.
- Original supplied images included under `public/reference/`.
- Solving is local; no server or account required. The optional Google Fonts stylesheet makes an external font request; system fonts work if unavailable.

## Orientation

The net uses cubejs facelet order **U R F D L B**, nine stickers each, read row by row looking directly at each face. Hold white up, green front and red right. Back is viewed from behind. Centers establish the color scheme; other physical color schemes can be entered by mapping each color to its center.

`U R F D L B` name faces. An apostrophe means counterclockwise when looking straight at that face; `2` means 180°. The uploaded `Ui` / `Ri` notation is normalized to `U'` / `R'`.

Practice mode starts from the inverse of an algorithm so the displayed sequence returns to solved. It teaches notation and execution; it does not detect beginner-method stages. The reference algorithms are not a complete beginner method. No camera recognition is included.

## Checks

```sh
npm test
npm run build
```

Tests exercise random legal states, impossible states, complete solver results and reverse playback. CI runs both checks on pushes and pull requests.

## References and licenses

User-supplied diagrams are retained as reference material. Their original source and redistribution rights have not been established; review before publishing the repository publicly. cubejs is MIT licensed; see its bundled license. This app is not affiliated with Rubik’s.
