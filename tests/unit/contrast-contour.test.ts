import { describe, it, expect } from 'vitest'
import { parse, to, contrast } from 'colorjs.io/fn'
import '../../src/color'
import {
  relativeLuminance,
  wcagMinimumRatio,
  contrastLevels,
  isoPolylines,
  contrastPolylines,
} from '../../src/utils/contrast-contour'

const Y = (css: string) => to(parse(css), 'xyz-d65').coords[1]!

describe('relativeLuminance', () => {
  it('matches colorjs.io CIE Y for sRGB colors', () => {
    for (const css of ['white', 'black', 'red', 'rgb(40% 70% 20%)', '#777', 'oklch(0.6 0.1 250)']) {
      const [r, g, b] = to(parse(css), 'srgb').coords as number[]
      expect(relativeLuminance(r!, g!, b!)).toBeCloseTo(Y(css), 6)
    }
  })

  it('matches colorjs.io CIE Y for Display P3 colors', () => {
    for (const css of ['color(display-p3 1 0 0)', 'color(display-p3 0.2 0.9 0.4)', 'color(display-p3 0.5 0.5 0.5)']) {
      const [r, g, b] = parse(css).coords as number[]
      expect(relativeLuminance(r!, g!, b!, true)).toBeCloseTo(Y(css), 6)
    }
  })
})

describe('wcagMinimumRatio (WCAG 2.x SC 1.4.3)', () => {
  it('needs 4.5:1 for normal text', () => {
    expect(wcagMinimumRatio(16)).toBe(4.5)
    expect(wcagMinimumRatio(23.9)).toBe(4.5)
    expect(wcagMinimumRatio(18, 700)).toBe(4.5) // 13.5pt bold is not large
  })

  it('needs 3:1 for large text: 18pt (24px), or 14pt (18.67px) bold', () => {
    expect(wcagMinimumRatio(24)).toBe(3)
    expect(wcagMinimumRatio(19, 700)).toBe(3)
    expect(wcagMinimumRatio(18.67, 800)).toBe(3)
  })

  it('falls back to 16px for a bad size', () => {
    expect(wcagMinimumRatio(NaN)).toBe(4.5)
  })
})

describe('contrastLevels', () => {
  it('puts each level exactly at the required ratio', () => {
    const textY = Y('#767676')
    const levels = contrastLevels(textY, 4.5)
    expect(levels.length).toBeGreaterThan(0)
    for (const l of levels) {
      const ratio = (Math.max(l, textY) + 0.05) / (Math.min(l, textY) + 0.05)
      expect(ratio).toBeCloseTo(4.5, 9)
    }
  })

  it('white text only has a darker level, black text only a lighter one', () => {
    const [white] = contrastLevels(1, 4.5)
    expect(contrastLevels(1, 4.5)).toHaveLength(1)
    expect(white).toBeLessThan(1)
    // #767676 is the classic lightest gray passing 4.5:1 with white
    expect(contrast(parse('#767676'), parse('white'), 'WCAG21')).toBeGreaterThanOrEqual(4.5)
    expect(Y('#767676')).toBeLessThanOrEqual(white!)
    expect(Y('#777777')).toBeGreaterThan(white!)

    expect(contrastLevels(0, 4.5)).toHaveLength(1)
    expect(contrastLevels(0, 4.5)[0]).toBeCloseTo(0.175, 9)
  })

  it('mid gray text both sides when possible, none when no background can reach the ratio', () => {
    // #888 vs black is ~5.9:1, so only the darker side exists at 4.5:1
    expect(contrastLevels(Y('#888'), 4.5)).toHaveLength(1)
    // neither black (~5.9:1) nor white (~3.5:1) reaches 7:1 against #888
    expect(contrastLevels(Y('#888'), 7)).toEqual([])
  })
})

describe('isoPolylines', () => {
  it('traces a straight line across a vertical gradient, interpolated', () => {
    const W = 5, H = 11
    const grid = new Float32Array(W * H)
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) grid[j * W + i] = 1 - j / (H - 1)
    const lines = isoPolylines(grid, W, H, 0.35)
    expect(lines).toHaveLength(1)
    expect(lines[0]).toHaveLength(W)
    for (const p of lines[0]!) expect(p.y).toBeCloseTo(6.5, 5)
    expect(lines[0]!.map(p => p.x).sort((a, b) => a - b)).toEqual([0, 1, 2, 3, 4])
  })

  it('chains a closed ring into one loop', () => {
    const W = 21, H = 21
    const grid = new Float32Array(W * H)
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) grid[j * W + i] = Math.hypot(i - 10, j - 10)
    const lines = isoPolylines(grid, W, H, 6.3)
    expect(lines).toHaveLength(1)
    const ring = lines[0]!
    expect(ring[0]).toEqual(ring[ring.length - 1])
    for (const p of ring) expect(Math.hypot(p.x - 10, p.y - 10)).toBeCloseTo(6.3, 0)
  })

  it('returns nothing when the level is never crossed', () => {
    expect(isoPolylines(new Float32Array(16).fill(0.5), 4, 4, 0.7)).toEqual([])
  })

  it('scales grid units to the canvas', () => {
    const W = 3, H = 3
    const grid = new Float32Array([1, 1, 1, 0.5, 0.5, 0.5, 0, 0, 0])
    const [line] = contrastPolylines(grid, W, H, [0.75], 200, 100)
    expect(line!.map(p => p.y)).toEqual([25, 25, 25])
    expect(line!.map(p => p.x).sort((a, b) => a - b)).toEqual([0, 100, 200])
  })
})
