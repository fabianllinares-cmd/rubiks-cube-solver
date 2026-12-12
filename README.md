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

## Apple Cube learning guide

Open **Learn the moves → Apple Cube** for five stages: stem-side cross, first-layer corners, middle edges, final cross, final corner orientation. Each card includes a holding position, surface-fit checkpoint, original schematic illustration, and a time-stamped video link. Single-row SVG notation strips have exact move labels and an independent player with previous/next, repeat, speed and pause controls. Practice progress stays in this browser’s local storage.

This is a guided physical-puzzle lesson, not an Apple Cube state solver or shape simulation. The standard color-entry solver remains for a standard 3×3. Gray and cyan on illustrations are instructional highlights, not extra puzzle colors.

Source: [Cube Area FUN’s Apple Cube video](https://www.youtube.com/watch?v=jXudJ32a4Wo) and [the creator’s published diagrams](https://cubearea.fun/apple-cube-3x3/). Video chapter times: 0:50, 4:00, 6:47, 8:36, 10:18. The transcript and all four linked algorithm schemes were inspected; the video picture buffered in the research browser, so visual correspondence to every demonstrated turn could not be checked. Illustrations are newly generated schematic targets, not video frames.

The first-corner sequence is `U R U' R'`. Middle insertions are rendered as equivalent fixed-grip eight-move sequences; the video regrips midway. Final edges use `F R U R' U' F'`. The last corner algorithm is **`U R' U' R` with the last layer facing front**, as shown in the creator’s “dislike” diagram; move only F between corners. Do not mix this holding position with a different down-face corner-twist convention.

Centre alignment adds three complete playable sequences. Quarter turns rotate U and F in opposite directions; the inverse reverses both. All three are tested to restore every edge and corner and to have the advertised net centre rotations. Reference: https://www.dhushara.com/cubes/index.htm

The third puzzle tab, Picture Cube, contains the independent centre-alignment guide with 180° and both 90° corrections. Apple Cube retains its original five steps.

## Additional puzzle guides

Learn the moves includes separate 2×2 Cube and Pyraminx tabs. The 2×2 guide covers first-layer corners, corner placement (including adjacent and diagonal swaps), and final twists. The Pyraminx guide covers tips, axial centres, first-layer edges, and final edge cycling/flipping with explicit 120° notation. Both have puzzle-specific SVG turn diagrams, independent playback, speeds, repeat controls, and saved practice progress. These are physical-puzzle guides; the colour-entry automatic solver remains a standard 3×3 solver. Tests independently verify the advertised corner swaps and Pyraminx last-layer edge effects.

## Languages

The header selector switches between English, Spanish and German without resetting the cube, current puzzle tab or playback position. All five guides, status text, errors, move descriptions, diagram labels and accessibility labels are translated. Standard move letters stay unchanged. Browser language supplies the initial default; local storage remembers the selection. Add ?lang=en, ?lang=es or ?lang=de to share a language-specific link. Original third-party reference images and linked videos retain their original content.
