import * as colorjs from "colorjs.io/fn";
import { type ColorConstructor, parse, contrast, contrastLstar, to, inGamut } from 'colorjs.io/fn'

export type Theme = 'auto' | 'light' | 'dark'
export type StandardSpace = 'srgb' | 'hex' | 'hsl' | 'hwb' | 'lab' | 'lch' | 'oklab' | 'oklch'
export type WideRGB = 'srgb-linear' | 'display-p3' | 'rec2020' | 'a98-rgb' | 'prophoto' | 'xyz' | 'xyz-d50' | 'xyz-d65'
export type ColorSpace = StandardSpace | WideRGB
export const COLOR_SPACES: ColorSpace[] = [
  'hex', 'srgb', 'srgb-linear', 'hsl', 'hwb',
  'lab', 'lch', 'oklab', 'oklch',
  'display-p3', 'a98-rgb', 'rec2020', 'prophoto',
  'xyz', 'xyz-d50', 'xyz-d65'
]

colorjs.ColorSpace.register(colorjs.sRGB);
colorjs.ColorSpace.register(colorjs.sRGB_Linear);
colorjs.ColorSpace.register(colorjs.HSL);
colorjs.ColorSpace.register(colorjs.HWB);
colorjs.ColorSpace.register(colorjs.Lab);
colorjs.ColorSpace.register(colorjs.LCH);
colorjs.ColorSpace.register(colorjs.OKLab);
colorjs.ColorSpace.register(colorjs.OKLCH);
colorjs.ColorSpace.register(colorjs.P3);
colorjs.ColorSpace.register(colorjs.A98RGB);
colorjs.ColorSpace.register(colorjs.ProPhoto);
colorjs.ColorSpace.register(colorjs.REC_2020);
colorjs.ColorSpace.register(colorjs.XYZ_D65);
colorjs.ColorSpace.register(colorjs.XYZ_D50);
colorjs.ColorSpace.register(colorjs.Okhsv);

// A `none` component (null or NaN, depending on colorjs.io's version) stays missing
const clamp = (v: number | null, min = -Infinity, max = Infinity) =>
  v == null || Number.isNaN(v) ? v : Math.max(min, Math.min(max, v))

// CSS Color 5 notations colorjs.io can't parse: color-mix() and relative
// colors (`oklch(from red l c h)`, `rgb(from #123 r g b / 50%)`)
const COLOR5 = /color-mix\(|\(\s*from\s/i
// ...unless they depend on where they're used: a var() or env() the probe
// can't see, or currentcolor / light-dark() / system colors, which resolve
// against the element, its color-scheme and forced colors, not one fixed
// color (CSS Color 4 § 6.2 system colors, deprecated ones and vendor ones too)
const SYSTEM_COLORS = [
  'canvas', 'canvastext', 'linktext', 'visitedtext', 'activetext',
  'buttonface', 'buttontext', 'buttonborder', 'field', 'fieldtext',
  'highlight', 'highlighttext', 'selecteditem', 'selecteditemtext', 'mark',
  'marktext', 'graytext', 'accentcolor', 'accentcolortext', 'activeborder',
  'activecaption', 'appworkspace', 'background', 'buttonhighlight',
  'buttonshadow', 'captiontext', 'inactiveborder', 'inactivecaption',
  'inactivecaptiontext', 'infobackground', 'infotext', 'menu', 'menutext',
  'scrollbar', 'threeddarkshadow', 'threedface', 'threedhighlight',
  'threedlightshadow', 'threedshadow', 'window', 'windowframe', 'windowtext',
]
const CONTEXTUAL = new RegExp(`\\b(?:var|env|attr|light-dark)\\(|currentcolor|-(?:webkit|moz)-|\\b(?:${SYSTEM_COLORS.join('|')})\\b`, 'i')

let probe: HTMLElement | null = null

/**
 * Resolve color-mix() or a relative color to the absolute color the browser
 * computes for it, e.g. `color-mix(in oklch, red, blue)` →
 * `oklch(0.539974 0.285457 326.643)`; Chromium, Firefox and WebKit serialize
 * the computed value in the mix / origin space, which the picker then edits.
 * Anything else (already parseable, invalid, context-dependent, no DOM) is
 * returned unchanged.
 */
export function resolveCSSColor(str: string): string {
  if (typeof str !== 'string' || !COLOR5.test(str) || CONTEXTUAL.test(str)) return str
  if (typeof document === 'undefined' || !document.documentElement || typeof getComputedStyle !== 'function') return str
  try {
    parse(str)
    return str
  } catch { }
  try {
    probe ??= document.createElement('span')
    probe.style.cssText = 'display:none'
    probe.style.setProperty('color', str)
    // The browser rejected it: not a color
    if (!probe.style.getPropertyValue('color')) return str
    // Only a connected element has a computed style
    document.documentElement.append(probe)
    const computed = getComputedStyle(probe).color
    probe.remove()
    parse(computed)
    return computed
  } catch {
    probe?.remove()
    return str
  }
}

/**
 * Parse a CSS color the way a browser does: colorjs.io's parse(), plus the
 * parsed-value-time rules of CSS Color 4 that it leaves out, so the picker
 * loads the same color the browser renders.
 *
 * - legacy rgb()/rgba() channels clamp to 0-255 / 0-100%
 *   (rgb(300 0 0) is red, not an out-of-gamut red)
 * - hsl() saturation and lightness clamp to 0-100%, hwb() whiteness and
 *   blackness to >= 0
 *   (hsl(30 -10% 50%) is gray, not blue)
 * - lab()/lch() L clamps to 0-100, oklab()/oklch() L to 0-1, chroma to >= 0
 *   (lab(120 0 0) is white; oklch(60% -0.1 30) is gray)
 * - alpha clamps to 0-1, and a `none` alpha is a missing component, which
 *   resolves to 0 (§ 4.4), so rgb(255 0 0 / none) is transparent, not opaque
 *
 * color() channels are not clamped: they are how you write HDR / out-of-gamut colors.
 */
export function parseCSSColor(str: string): ColorConstructor {
  const meta: { formatId?: string } = {}
  let c: ColorConstructor & { alpha: number | null }
  try {
    c = parse(str, { meta } as any) as typeof c
  } catch (e) {
    // color-mix() / relative colors: parse what the browser computes
    const resolved = resolveCSSColor(str)
    if (resolved === str) throw e
    c = parse(resolved, { meta } as any) as typeof c
  }
  const [x, y, z] = c.coords as [number, number, number]
  const fmt = meta.formatId
  let coords = [x, y, z] as [number, number, number]
  if (c.spaceId === 'srgb' && (fmt === 'rgb' || fmt === 'rgba')) coords = [clamp(x, 0, 1), clamp(y, 0, 1), clamp(z, 0, 1)] as typeof coords
  else if (c.spaceId === 'hsl') coords = [x, clamp(y, 0, 100), clamp(z, 0, 100)] as typeof coords
  else if (c.spaceId === 'hwb') coords = [x, clamp(y, 0), clamp(z, 0)] as typeof coords
  else if (c.spaceId === 'lab') coords = [clamp(x, 0, 100), y, z] as typeof coords
  else if (c.spaceId === 'lch') coords = [clamp(x, 0, 100), clamp(y, 0), z] as typeof coords
  else if (c.spaceId === 'oklab') coords = [clamp(x, 0, 1), y, z] as typeof coords
  else if (c.spaceId === 'oklch') coords = [clamp(x, 0, 1), clamp(y, 0), z] as typeof coords
  const alpha = c.alpha === null || Number.isNaN(c.alpha) ? 0 : clamp(c.alpha, 0, 1)!
  return { ...c, coords, alpha }
}

export function parseCoords(x: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, x))
}

/**
 * Paint a (possibly translucent) color over an opaque backdrop the way the
 * browser does: source-over compositing of gamma-encoded sRGB (CSS Color 4
 * §12 / Compositing 1). Coordinates stay unclamped so wide-gamut colors keep
 * their extra chroma; `none` channels count as 0. Opaque colors pass through.
 */
export function compositeOver(color: ColorConstructor, backdrop: string | ColorConstructor = 'white'): ColorConstructor {
  const a = color.alpha === null || color.alpha === undefined || Number.isNaN(color.alpha) ? 1 : clamp(color.alpha, 0, 1)!
  if (a >= 1) return color
  const bg = to(typeof backdrop === 'string' ? parseCSSColor(backdrop) : backdrop, 'srgb').coords
  const fg = to({ ...color, alpha: 1 }, 'srgb').coords
  const coords = fg.map((v, i) => (Number.isNaN(v as number) || v === null ? 0 : v as number) * a + (bg[i] as number || 0) * (1 - a))
  return { spaceId: 'srgb', coords: coords as [number, number, number], alpha: 1 }
}

/**
 * WCAG 2.1 contrast of white and black text over `c` as it is painted on
 * `backdrop`. A translucent color is composited first: contrast() ignores
 * alpha, which scored `transparent` as black (21:1 against white text).
 * Throws on an unparseable color; contrastColor() is the non-throwing form.
 */
export function contrastRatios(c: string, backdrop: string = 'white'): { white: number, black: number } {
  const color = compositeOver(parseCSSColor(c), backdrop)
  try {
    return {
      white: contrast(color, 'white', 'WCAG21') ?? contrastLstar(color, 'white'),
      black: contrast(color, 'black', 'WCAG21') ?? contrastLstar(color, 'black'),
    }
  } catch {
    return { white: contrastLstar(color, 'white'), black: contrastLstar(color, 'black') }
  }
}

/**
 * Text color (white or black) that reads best on `c`. `backdrop` is the
 * opaque surface the color sits on (the panel's Canvas), which decides the
 * answer for translucent colors: `transparent` over a light panel needs black.
 */
export function contrastColor(c: string, backdrop: string = 'white'): 'white' | 'black' {
  try {
    const { white, black } = contrastRatios(c, backdrop)
    return white > black ? 'white' : 'black'
  } catch {
    return 'black'
  }
}

export type Gamut = 'srgb' | 'p3' | 'rec2020' | 'xyz'
export function detectGamut(colorStr: string): Gamut {
  let gamut: Gamut = 'srgb'
  if (!colorStr || colorStr.startsWith('#')) return gamut
  try {
    const c = parseCSSColor(colorStr)
    const srgb: ColorConstructor = { spaceId: 'srgb', coords: to(c, 'srgb').coords, alpha: null }
    const p3: ColorConstructor = { spaceId: 'p3', coords: to(c, 'p3').coords, alpha: null }
    const rec2020: ColorConstructor = { spaceId: 'rec2020', coords: to(c, 'rec2020').coords, alpha: null }
    const xyz: ColorConstructor = { spaceId: 'xyz', coords: to(c, 'xyz').coords, alpha: null }
    if (inGamut(xyz)) gamut = 'xyz'
    if (inGamut(rec2020)) gamut = 'rec2020'
    if (inGamut(p3)) gamut = 'p3'
    if (inGamut(srgb)) gamut = 'srgb'
  } catch { }
  return gamut
}

export function getColorJSSpaceID(space: ColorSpace | string) {
  if (space === 'display-p3') return 'p3'
  if (space === 'a98-rgb') return 'a98rgb'
  return space
}

// Two editing spaces that name the same colorjs space (`xyz` is an alias of
// `xyz-d65`). Hex and srgb share a colorjs space but are distinct formats
export function isSameColorSpace(a: ColorSpace | string, b: ColorSpace | string) {
  if (a === b) return true
  if (a === 'hex' || b === 'hex') return false
  try {
    return colorjs.ColorSpace.get(getColorJSSpaceID(a)).id === colorjs.ColorSpace.get(getColorJSSpaceID(b)).id
  } catch {
    return false
  }
}

export interface ColorCoords {
  /** The space the coords are in (`hex` reads as `srgb`) */
  space: ColorSpace
  /** Channel values as plain numbers in that space's reference range */
  coords: [number, number, number]
  /** 0-1 */
  alpha: number
}

/**
 * A color's channels as numbers in any supported space (issue #35), for code
 * that needs math, not a CSS string. Ranges are the CSS reference ranges:
 * srgb/display-p3/rec2020/etc 0-1 (x255 for 8-bit), hsl s/l and hwb w/b 0-100,
 * lab/lch L 0-100, oklab/oklch L 0-1, hues in degrees. No gamut mapping, so an
 * out-of-gamut color reads outside 0-1. Missing channels (`none`, the powerless
 * hue of a gray) read as 0, as they do in CSS conversion.
 */
// Far below anything a picker channel can show (2 decimals of a 0-100 range),
// far above float noise from a round trip through XYZ (~1e-13)
const POWERLESS_EPSILON = 1e-9

export function colorCoords(value: string, space: ColorSpace | string): ColorCoords {
  if (!COLOR_SPACES.includes(space as ColorSpace)) throw new RangeError(`Unsupported color space: ${space}`)
  const target: ColorSpace = space === 'hex' ? 'srgb' : space as ColorSpace
  const parsed = parseCSSColor(value)
  const converted = to(parsed, getColorJSSpaceID(target))
  const num = (n: number | null) => (n === null || Number.isNaN(n) ? 0 : n)
  let [x, y, z] = (converted.coords as [number | null, number | null, number | null]).map(num) as [number, number, number]
  // A gray that arrives from another space (oklch(60% 0 none), lab(50 0 0),
  // a p3 gray) lands in hsl/hwb with float noise (s = 4e-14, w + b = 99.99..)
  // that Color.js doesn't treat as powerless, so the hue read 345 or 180.
  // Snap the noise and zero the hue, as the docs promise for a gray
  // (at L = 0 or 100 Color.js divides noise by noise: lab(100 0 0) read s = 50)
  if (target === 'hsl' && (Math.abs(y) < POWERLESS_EPSILON || Math.abs(z) < POWERLESS_EPSILON || Math.abs(z - 100) < POWERLESS_EPSILON)) { x = 0; y = 0 }
  else if (target === 'hwb' && y + z >= 100 - POWERLESS_EPSILON) x = 0
  // Hues read in [0, 360), as CSS computes them (hsl(390 …) is hsl(30 …))
  if (target === 'hsl' || target === 'hwb') x = ((x % 360) + 360) % 360
  else if (target === 'lch' || target === 'oklch') z = ((z % 360) + 360) % 360
  return { space: target, coords: [x, y, z], alpha: num(parsed.alpha as number | null) }
}

export function reverseColorJSSpaceID(space: string): ColorSpace | string {
  if (space === 'p3') return 'display-p3'
  if (space === 'a98rgb') return 'a98-rgb'
  return space
}

export function alphaToString(alpha: string | number) {
  return alpha === '100' || alpha === 100 ? '' : ` / ${alpha}%`
}

export function isRGBLike(space: string) {
  return [
    'srgb-linear',
    'display-p3',
    'rec2020',
    'a98-rgb',
    'prophoto',
    'xyz',
    'xyz-d50',
    'xyz-d65'
  ].includes(space)
}

export function rgbColor(space: string, r: string | number, g: string | number, b: string | number, a: string | number) {
  const s = space === 'prophoto' ? 'prophoto-rgb' : space
  return `color(${s} ${r}% ${g}% ${b}%${alphaToString(a)})`
}
