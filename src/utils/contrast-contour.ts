/**
 * Text contrast guide lines for the 2D area (issue #53).
 *
 * WCAG 2.x contrast is a function of relative luminance only:
 *   ratio = (L_lighter + 0.05) / (L_darker + 0.05)
 * so, for a given text color, the backgrounds that sit exactly at the
 * required ratio form at most two iso-luminance levels: one darker than the
 * text and one lighter. Every area pixel on the far side of a level passes.
 * We sample the area's luminance on a grid and trace those levels with
 * marching squares; the result is plain polylines the canvas can stroke.
 *
 * Shared by the area worker and the main-thread fallback, so it must stay
 * free of DOM and colorjs imports.
 */

export type Point = { x: number; y: number };

/** sRGB / Display P3 transfer function (they share it), encoded -> linear */
function linearize(c: number): number {
  const v = Math.max(0, Math.min(1, c));
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
}

/**
 * Relative luminance (CIE Y, D65) of an in-gamut, encoded RGB triple.
 * `p3` picks the Display P3 primaries, else sRGB (WCAG 2.x's definition).
 * Rows are the Y row of each space's linear-RGB -> XYZ-D65 matrix
 * (CSS Color 4 §10.4 / sample code), so they match colorjs.io's luminance.
 */
export function relativeLuminance(r: number, g: number, b: number, p3 = false): number {
  const R = linearize(r), G = linearize(g), B = linearize(b);
  return p3
    ? 0.2289745640697488 * R + 0.6917385218365064 * G + 0.079286914093745 * B
    : 0.21263900587151027 * R + 0.715168678767756 * G + 0.07219231536073371 * B;
}

/**
 * Minimum WCAG 2.x AA ratio for text of this size and weight.
 * Large-scale text (SC 1.4.3) is at least 18pt (24px), or 14pt (18.67px)
 * when bold (700+), and needs 3:1; everything else needs 4.5:1.
 */
export function wcagMinimumRatio(fontSizePx: number, fontWeight = 400): number {
  const size = Number.isFinite(fontSizePx) ? fontSizePx : 16;
  const bold = Number.isFinite(fontWeight) && fontWeight >= 700;
  const large = size >= 24 || (bold && size >= 14 * 4 / 3);
  return large ? 3 : 4.5;
}

/**
 * The background luminance levels where contrast against text of luminance
 * `textY` equals `ratio`. Levels outside (0, 1) are dropped: no background
 * can reach them, so that side of the text never passes.
 */
export function contrastLevels(textY: number, ratio: number): number[] {
  const y = Math.max(0, Math.min(1, textY));
  const darker = (y + 0.05) / ratio - 0.05;
  const lighter = ratio * (y + 0.05) - 0.05;
  return [darker, lighter].filter(l => l > 0 && l < 1);
}

/**
 * Marching squares over a row-major W×H grid: the polylines where the grid
 * crosses `level`, in grid units (x 0..W-1, y 0..H-1), segments chained into
 * continuous lines so dashes flow along them.
 */
export function isoPolylines(grid: ArrayLike<number>, W: number, H: number, level: number): Point[][] {
  if (W < 2 || H < 2 || grid.length < W * H) return [];
  const v = (i: number, j: number) => grid[j * W + i]!;
  const points = new Map<string, Point>();
  const segs: [string, string][] = [];

  // A crossing on an edge, keyed by the edge so neighbouring cells share it
  const hEdge = (i: number, j: number) => { // (i,j) -> (i+1,j)
    const key = `h${i},${j}`;
    if (!points.has(key)) {
      const a = v(i, j), b = v(i + 1, j);
      points.set(key, { x: i + (level - a) / (b - a), y: j });
    }
    return key;
  };
  const vEdge = (i: number, j: number) => { // (i,j) -> (i,j+1)
    const key = `v${i},${j}`;
    if (!points.has(key)) {
      const a = v(i, j), b = v(i, j + 1);
      points.set(key, { x: i, y: j + (level - a) / (b - a) });
    }
    return key;
  };

  for (let j = 0; j < H - 1; j++) {
    for (let i = 0; i < W - 1; i++) {
      const tl = v(i, j) >= level, tr = v(i + 1, j) >= level;
      const br = v(i + 1, j + 1) >= level, bl = v(i, j + 1) >= level;
      if (tl === tr && tr === br && br === bl) continue;
      const T = tl !== tr ? hEdge(i, j) : null;
      const B = bl !== br ? hEdge(i, j + 1) : null;
      const L = tl !== bl ? vEdge(i, j) : null;
      const R = tr !== br ? vEdge(i + 1, j) : null;
      if (T && R && B && L) {
        // saddle: the cell center decides which diagonal is connected
        const center = (v(i, j) + v(i + 1, j) + v(i + 1, j + 1) + v(i, j + 1)) / 4 >= level;
        if (center === tl) segs.push([T, R], [B, L]); // tl-br joined: cut off tr and bl
        else segs.push([L, T], [R, B]);               // tr-bl joined: cut off tl and br
      } else {
        const ends = [T, R, B, L].filter((k): k is string => k !== null);
        if (ends.length === 2) segs.push([ends[0]!, ends[1]!]);
      }
    }
  }

  // Chain segments through their shared edge keys (each key joins <= 2 segments)
  const byKey = new Map<string, number[]>();
  segs.forEach(([a, b], n) => {
    for (const k of [a, b]) {
      const list = byKey.get(k);
      if (list) list.push(n); else byKey.set(k, [n]);
    }
  });
  const used = new Uint8Array(segs.length);
  const walk = (from: string, line: string[]) => {
    let key = from;
    for (;;) {
      const next = byKey.get(key)?.find(n => !used[n]);
      if (next === undefined) return;
      used[next] = 1;
      const [a, b] = segs[next]!;
      key = a === key ? b : a;
      line.push(key);
    }
  };
  const lines: Point[][] = [];
  for (let n = 0; n < segs.length; n++) {
    if (used[n]) continue;
    used[n] = 1;
    const [a, b] = segs[n]!;
    const forward = [b];
    walk(b, forward);
    const backward: string[] = [];
    walk(a, backward);
    const keys = [...backward.reverse(), a, ...forward];
    lines.push(keys.map(k => points.get(k)!));
  }
  return lines;
}

/**
 * Contrast guide polylines for every level, scaled from grid units to a
 * `width`×`height` canvas (grid samples span the canvas edge to edge).
 */
export function contrastPolylines(
  grid: ArrayLike<number>, W: number, H: number, levels: number[], width: number, height: number
): Point[][] {
  const sx = width / (W - 1), sy = height / (H - 1);
  return levels.flatMap(level =>
    isoPolylines(grid, W, H, level).map(line => line.map(p => ({ x: p.x * sx, y: p.y * sy })))
  );
}

/**
 * Stroke contrast guides: a dark halo under white dots, so the line reads on
 * both the light and dark parts of the area and never looks like the dashed
 * gamut boundaries.
 */
export function drawContrastLines(ctx: CanvasRenderingContext2D, lines: Point[][], dpr: number) {
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  for (const [stroke, width, dash] of [
    ['rgba(0,0,0,0.5)', 3 * dpr, []],
    ['#fff', 1.5 * dpr, [0.01, 3.5 * dpr]],
  ] as const) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.setLineDash(dash as unknown as number[]);
    for (const line of lines) {
      if (line.length < 2) continue;
      ctx.beginPath();
      ctx.moveTo(line[0]!.x, line[0]!.y);
      for (let i = 1; i < line.length; i++) ctx.lineTo(line[i]!.x, line[i]!.y);
      ctx.stroke();
    }
  }
  ctx.restore();
}
