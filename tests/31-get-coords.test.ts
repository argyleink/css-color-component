import { describe, it, expect, vi } from 'vitest'
import './setup'
import '../src/index'
import { colorCoords } from '../src/color'

// Issue #35: the color as numbers (decimal / 8-bit), not only a CSS string
function makeEl(value?: string) {
  const el = document.createElement('color-input') as any
  if (value) el.setAttribute('value', value)
  document.body.appendChild(el)
  return el
}

const close = (a: number[], b: number[], digits = 6) => a.forEach((v, i) => expect(v).toBeCloseTo(b[i], digits))

describe('getCoords() / change detail coords (#35)', () => {
  it('reads the editing space by default, as plain numbers', () => {
    const el = makeEl('oklch(70% 0.15 240)')
    const { space, coords, alpha } = el.getCoords()
    expect(space).toBe('oklch')
    close(coords, [0.7, 0.15, 240])
    expect(alpha).toBe(1)
  })

  it('converts to any supported space; srgb x255 is 8-bit RGB', () => {
    const el = makeEl('#3b82f6')
    const { space, coords } = el.getCoords('srgb')
    expect(space).toBe('srgb')
    expect(coords.map((c: number) => Math.round(c * 255))).toEqual([0x3b, 0x82, 0xf6])
    // hex is an srgb format, its coords are srgb's
    expect(el.getCoords('hex').space).toBe('srgb')
    close(el.getCoords('hex').coords, coords)
  })

  it('accepts the CSS names for wide-gamut spaces', () => {
    const el = makeEl('color(display-p3 1 0 0)')
    const { space, coords } = el.getCoords('display-p3')
    expect(space).toBe('display-p3')
    close(coords, [1, 0, 0])
    // out of sRGB: no gamut mapping, the red channel reads above 1
    expect(el.getCoords('srgb').coords[0]).toBeGreaterThan(1)
  })

  it('carries alpha and reads none / powerless hue as 0', () => {
    const el = makeEl('oklch(50% 0 none / 0.25)')
    const { coords, alpha } = el.getCoords()
    close(coords, [0.5, 0, 0])
    expect(alpha).toBe(0.25)
    expect(Number.isNaN(el.getCoords('hsl').coords[0])).toBe(false)
  })

  it('reads the hue of a gray from another space as 0 in hsl/hwb, not float-noise hues', () => {
    // these used to read hsl [345, 4e-14, 50.2] / hwb [345, ...] and [180, ...]
    // lab(100 0 0) read hsl [120, 50, 99.99..]: noise / noise at L = 100
    for (const gray of ['oklch(60% 0 none)', 'lab(50 0 0)', 'color(display-p3 0.5 0.5 0.5)', 'lab(100 0 0)', 'lab(0 0 0)', 'oklch(100% 0 none)', 'color(xyz-d65 0 0 0)']) {
      const el = makeEl(gray)
      const hsl = el.getCoords('hsl').coords
      expect(hsl[0]).toBe(0)
      expect(hsl[1]).toBe(0)
      expect(el.getCoords('hwb').coords[0]).toBe(0)
    }
    // a real (if faint) hue is kept
    expect(colorCoords('hsl(200 0.5% 50%)', 'hsl').coords[0]).toBeCloseTo(200, 6)
    expect(colorCoords('hwb(200 40% 50%)', 'hwb').coords[0]).toBeCloseTo(200, 6)
  })

  it('takes the same space spellings as the colorspace property', () => {
    const el = makeEl('#3b82f6')
    el.colorspace = 'SRGB'
    expect(el.colorspace).toBe('srgb')
    expect(el.getCoords('SRGB').space).toBe('srgb')
    expect(el.getCoords(' Display-P3 ').space).toBe('display-p3')
    expect(el.getCoords('rgb').space).toBe('srgb')
  })

  it('throws a RangeError for an unsupported space', () => {
    const el = makeEl('red')
    expect(() => el.getCoords('cmyk')).toThrow(RangeError)
    expect(() => el.getCoords(null)).toThrow(RangeError)
    expect(() => el.getCoords('')).toThrow(RangeError)
  })

  it('includes coords + alpha in the change event detail', () => {
    const el = makeEl()
    const spy = vi.fn()
    el.addEventListener('change', spy)
    el.value = 'hsl(200 100% 50% / 0.5)'
    const detail = spy.mock.calls[spy.mock.calls.length - 1][0].detail
    expect(detail.colorspace).toBe('hsl')
    close(detail.coords, [200, 100, 50])
    expect(detail.alpha).toBe(0.5)
  })

  it('colorCoords applies CSS parse-time clamping like the picker does', () => {
    close(colorCoords('rgb(300 0 0)', 'srgb').coords, [1, 0, 0])
  })
})
