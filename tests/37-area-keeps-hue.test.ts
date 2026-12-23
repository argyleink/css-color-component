import { beforeEach, describe, expect, it, vi } from 'vitest'
import '../src/index'
import type { ColorInput } from '../src/color-input'

// Picking black, white or gray in the area and then picking again must stay on
// the hue being edited. #000 has no hue to read back, so the area used to fall
// to 0: a blue picker turned pink after one visit to the black corner.

const RECT = { left: 0, top: 0, width: 200, height: 100, right: 200, bottom: 100, x: 0, y: 0, toJSON() {} } as DOMRect

function mount(value: string, attrs = '') {
  document.body.innerHTML = `<color-input value="${value}" ${attrs}></color-input>`
  const el = document.querySelector('color-input') as ColorInput
  const area = el.shadowRoot!.querySelector<HTMLElement>('.area-picker')!
  area.getBoundingClientRect = () => RECT
  area.setPointerCapture = vi.fn()
  area.releasePointerCapture = vi.fn()
  const fire = (type: string, x: number, y: number) => {
    const ev = new MouseEvent(type, { bubbles: true, cancelable: true, button: 0, clientX: x * 200, clientY: y * 100 })
    Object.defineProperties(ev, { pointerId: { value: 1 }, pointerType: { value: 'mouse' } })
    area.dispatchEvent(ev)
  }
  /** Click the area at a fraction of its width/height; returns the new value */
  const pick = (x: number, y: number) => { fire('pointerdown', x, y); fire('pointerup', x, y); return el.value }
  const key = (key: string, shiftKey = false) =>
    area.dispatchEvent(new KeyboardEvent('keydown', { key, shiftKey, bubbles: true, cancelable: true }))
  const thumb = () => ['--thumb-x', '--thumb-y'].map((p) => Math.round(parseFloat(area.style.getPropertyValue(p))))
  return { el, fire, pick, key, thumb }
}

const okHue = (el: ColorInput) => el.getCoords('oklch').coords[2]

describe('the area keeps its hue through colors that have none', () => {
  beforeEach(() => { document.body.innerHTML = '' })

  const spaces: Array<[string, string]> = [
    ['hex', '#3399cc'],
    ['srgb', 'rgb(20% 60% 80%)'],
    ['srgb-linear', 'color(srgb-linear 0.03 0.32 0.6)'],
    ['display-p3', 'color(display-p3 0.2 0.6 0.8)'],
    ['a98-rgb', 'color(a98-rgb 0.3 0.6 0.8)'],
    ['rec2020', 'color(rec2020 0.3 0.5 0.7)'],
    ['prophoto', 'color(prophoto-rgb 0.4 0.5 0.7)'],
    ['xyz', 'color(xyz 0.2 0.25 0.6)'],
    ['lch', 'lch(60% 50% 240)'],
  ]
  const corners: Array<[string, number, number]> = [['black', 0, 1], ['white', 0, 0], ['gray', 0, 0.4]]
  for (const [space, value] of spaces) {
    for (const [name, x, y] of corners) {
      it(`${space}: ${name}, then the same spot again, gives the same color`, () => {
        const { el, pick } = mount(value, `colorspace="${space}"`)
        const first = pick(0.6, 0.4)
        expect(pick(x, y)).not.toBe(first)
        expect(pick(0.6, 0.4)).toBe(first)
        expect(el.colorspace).toBe(space)
      })
    }
  }

  it('hex: near-grays do not drift the hue through 8-bit rounding', () => {
    const { pick } = mount('#3399cc')
    const first = pick(0.6, 0.4)
    for (let i = 1; i <= 8; i++) pick(0.01, i / 10)
    expect(pick(0.6, 0.4)).toBe(first)
  })

  it('hex: arrow keys walk into gray and back out on the same hue', () => {
    const { el, pick, key } = mount('#3399cc')
    pick(0.3, 0.4)
    const hue = okHue(el)
    for (let i = 0; i < 4; i++) key('ArrowLeft', true)
    expect(el.value).toMatch(/^#(..)\1\1$/)
    for (let i = 0; i < 3; i++) key('ArrowRight', true)
    expect(Math.abs(okHue(el) - hue)).toBeLessThan(3)
  })

  it('the thumb stays where it was dropped on the black edge', () => {
    const { el, pick, thumb } = mount('#3399cc')
    pick(0.6, 1)
    expect(el.value).toBe('#000')
    expect(thumb()).toEqual([60, 100])
  })

  it('a drag along the black edge ends where it was let go', () => {
    const { el, fire, thumb } = mount('#3399cc')
    fire('pointerdown', 0.2, 1)
    fire('pointermove', 0.5, 1)
    fire('pointermove', 0.8, 1)
    fire('pointerup', 0.8, 1)
    expect(el.value).toBe('#000')
    expect(thumb()).toEqual([80, 100])
  })

  it('no-hex-shorten: the padded hex still counts as the same pick', () => {
    const { el, pick, thumb } = mount('#3399cc', 'no-hex-shorten')
    pick(0.6, 1)
    expect(el.value).toBe('#000000')
    expect(thumb()).toEqual([60, 100])
  })

  it('an alpha edit on a near-gray keeps the hue', () => {
    const { el, pick } = mount('#3399cc')
    const first = pick(0.6, 0.4)
    const gray = pick(0.01, 0.4)
    el.value = `${gray}80`
    expect(pick(0.6, 0.4)).toBe(`${first}80`)
  })

  it('a gray typed or set from outside keeps the hue being edited', () => {
    const { el, pick } = mount('#3399cc')
    const first = pick(0.6, 0.4)
    el.value = '#808080'
    expect(pick(0.6, 0.4)).toBe(first)
  })

  it('a new color from outside always wins over the held one', () => {
    const { el, pick } = mount('#3399cc')
    pick(0, 1)
    el.value = '#cc3333'
    const red = okHue(el)
    pick(0.6, 0.4)
    expect(Math.abs(okHue(el) - red)).toBeLessThan(2)
  })

  it('a missing hue on a color with chroma is hue 0, not the held one', () => {
    const { el, pick } = mount('#3399cc')
    pick(0.6, 0.4)
    el.value = 'oklch(60% 50% none)'
    pick(0.6, 0.4)
    expect(okHue(el)).toBe(0)
  })

  it('lch: the H slider holds still on gray, and sets the area hue there', () => {
    const { el, pick } = mount('lch(60% 50% 240)')
    const lch = () => el.getCoords('lch').coords
    pick(0.04, 0.4)
    const tinted = lch()
    expect(tinted[1]).toBeGreaterThan(0)
    pick(0, 0.4)
    expect(lch()[1]).toBe(0)
    expect(Math.abs(lch()[2] - tinted[2])).toBeLessThan(4)
    pick(0, 1)
    expect(Math.abs(lch()[2] - tinted[2])).toBeLessThan(4)
    el.value = 'lch(60% 0% 30)'
    pick(0.04, 0.4)
    expect(Math.abs(lch()[2] - 30)).toBeLessThan(4)
  })
})
