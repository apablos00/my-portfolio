import type { CSSProperties } from "react";

/*
 * A finger joint: the business block and the technology block, cut to lock
 * together. Drawn in the manner of Hairline (github.com/lucasmarkes/hairline):
 * isometric solids with one stroke. The geometry is computed once on the
 * server; the colours and the sliding are CSS (see globals.css).
 */
type Pt = [number, number];

const BODY = 70; // length of each block behind its fingers
const FINGER = 44; // length of the fingers
const SLOT = 20; // width of one finger
const HEIGHT = 26;
const OPEN = 22; // how far each half rests from closed
const SCALE = 1.35;
const C = Math.SQRT1_2 * SCALE;

const project = ([x, y]: Pt, z = 0): Pt => [(x - y) * C, (x + y) * C * 0.5 - z * 0.866 * SCALE];

const businessBlock: Pt[] = [
  [-BODY, 0], [FINGER, 0], [FINGER, SLOT], [0, SLOT], [0, 2 * SLOT], [FINGER, 2 * SLOT],
  [FINGER, 3 * SLOT], [0, 3 * SLOT], [0, 4 * SLOT], [FINGER, 4 * SLOT], [FINGER, 5 * SLOT], [-BODY, 5 * SLOT],
];
const technologyBlock: Pt[] = [
  [FINGER, 0], [FINGER + BODY, 0], [FINGER + BODY, 5 * SLOT], [FINGER, 5 * SLOT], [FINGER, 4 * SLOT], [0, 4 * SLOT],
  [0, 3 * SLOT], [FINGER, 3 * SLOT], [FINGER, 2 * SLOT], [0, 2 * SLOT], [0, SLOT], [FINGER, SLOT],
];

const at = <T,>(list: T[], i: number) => list[(i + list.length) % list.length];
const unit = (a: Pt, b: Pt): Pt => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
};

/** Moves every edge of the outline inwards. */
function inset(outline: Pt[], by: number): Pt[] {
  return outline.map((p, i) => {
    const before = unit(at(outline, i - 1), p);
    const after = unit(p, at(outline, i + 1));
    return [p[0] - (before[1] + after[1]) * by, p[1] + (before[0] + after[0]) * by];
  });
}

/** Rounds every corner of the outline. */
function round(outline: Pt[], r: number, steps = 5): Pt[] {
  return outline.flatMap((p, i) => {
    const before = unit(p, at(outline, i - 1));
    const after = unit(p, at(outline, i + 1));
    const a: Pt = [p[0] + before[0] * r, p[1] + before[1] * r];
    const b: Pt = [p[0] + after[0] * r, p[1] + after[1] * r];
    return Array.from({ length: steps + 1 }, (_, k): Pt => {
      const t = k / steps;
      const u = 1 - t;
      return [
        u * u * a[0] + 2 * u * t * p[0] + t * t * b[0],
        u * u * a[1] + 2 * u * t * p[1] + t * t * b[1],
      ];
    });
  });
}

const path = (points: Pt[], close = true) =>
  "M" + points.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L") + (close ? "Z" : "");

/** The runs of wall that face the viewer, each with its depth for painting. */
function walls(outline: Pt[]) {
  const faces = outline.map((p, i) => {
    const q = at(outline, i + 1);
    return q[1] - p[1] - (q[0] - p[0]) > 1e-6;
  });
  const runs: { face: string; edge: string; depth: number }[] = [];
  outline.forEach((start, i) => {
    if (!faces[i] || at(faces, i - 1)) return;
    const points: Pt[] = [start];
    for (let k = i; at(faces, k); k++) points.push(at(outline, k + 1));
    const top = points.map((p) => project(p, HEIGHT));
    const foot = points.map((p) => project(p));
    runs.push({
      face: path([...top, ...[...foot].reverse()]),
      edge: path([top[0], ...foot, top[top.length - 1]], false),
      depth: points.reduce((sum, p) => sum + p[0] + p[1], 0) / points.length,
    });
  });
  return runs;
}

const halves = [
  { half: "half-a", outline: businessBlock },
  { half: "half-b", outline: technologyBlock },
].map(({ half, outline }) => {
  const rounded = round(outline, 3);
  return {
    half,
    walls: walls(rounded),
    top: path(rounded.map((p) => project(p, HEIGHT))),
    crease: path(round(inset(outline, 2.4), 1.6).map((p) => project(p, HEIGHT))),
  };
});

// Walls go down first, far to near; every top covers the walls behind it.
const allWalls = halves
  .flatMap(({ half, walls: runs }) => runs.map((run) => ({ half, ...run })))
  .sort((a, b) => a.depth - b.depth);

// Grain on one block, a regular grid on the other: two materials, one joint.
const grain = [22, 41, 60, 79].map((y, i) =>
  path(
    [project([-BODY + 12 + (i % 2) * 8, y], HEIGHT), project([-14 - (i % 3) * 7, y], HEIGHT)],
    false
  )
);
const grid = [0, 1, 2].flatMap((i) =>
  [0, 1, 2, 3].map((j) => project([FINGER + 20 + i * 16, 23 + j * 18], HEIGHT))
);

const [dx, dy] = project([OPEN, 0]);
const slide = {
  "--ax": `${-dx}px`,
  "--ay": `${-dy}px`,
  "--bx": `${dx}px`,
  "--by": `${dy}px`,
} as CSSProperties;

export default function Joint() {
  return (
    <svg
      className="joint"
      viewBox="-188 -78 322 196"
      role="img"
      aria-label="Two blocks, business and technology, cut so that they lock together"
      style={slide}
    >
      {allWalls.map((wall, i) => (
        <g key={i} className={`half ${wall.half}`}>
          <path className="wall" d={wall.face} />
          <path className="edge" d={wall.edge} />
        </g>
      ))}
      {halves.map(({ half, top, crease }) => (
        <g key={half} className={`half ${half}`}>
          <path className="face" d={top} />
          <path className="edge" d={top} />
          <path className="crease" d={crease} />
          {half === "half-a"
            ? grain.map((d) => <path key={d} className="grain" d={d} />)
            : grid.map(([x, y]) => (
                <ellipse
                  key={`${x},${y}`}
                  className="dot"
                  cx={x.toFixed(2)}
                  cy={y.toFixed(2)}
                  rx="2.4"
                  ry="1.2"
                />
              ))}
        </g>
      ))}
    </svg>
  );
}
