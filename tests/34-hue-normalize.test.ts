import { describe, it, expect } from 'vitest'
import { parse, getColor, deltaE } from 'colorjs.io/fn'
import './setup'
import '../src/index'
import { colorCoords } from '../src/color'

// A hue is an angle, so hsl(390 …) is hsl(30 …) and lch(… -30) is
// lch(… 330) (CSS Color 4 § 4.3). The picker kept the authored number: the
// hue slider (0-359) pinned at its end and the first nudge jumped the color
// from orange (30°) to red-magenta (358°)
function make(value: string) {
  document.body.innerHTML = `<color-input value="${value}"></color-input>`
  return document.querySelector('color-input') as any
}
const range = (el: any, ch: string) => el.shadowRoot.querySelector(`.controls input[type="range"].ch-${ch}`) as HTMLInputElement
const num = (el: any, ch: string) => el.shadowRoot.querySelector(`.controls input[type="number"].ch-${ch}`) as HTMLInputElement
const nextFrame = () => new Promise(r => requestAnimationFrame(() => r(undefined)))
const same = (a: string, b: string) => deltaE(getColor(parse(a)), getColor(parse(b)), '2000')

const CASES: Array<[string, string, string]> = [
  ['hsl(390 80% 60%)', 'hsl(30 80% 60%)', '30'],
  ['hsl(-30 80% 60%)', 'hsl(330 80% 60%)', '330'],
  ['hsl(720 80% 60% / 50%)', 'hsl(0 80% 60% / 50%)', '0'],
  ['hwb(-90 20% 10%)', 'hwb(270 20% 10%)', '270'],
  ['lch(60% 30% -30)', 'lch(60% 30% 330)', '330'],
  ['oklch(70% 40% 400)', 'oklch(70% 40% 40)', '40'],
]

describe('out-of-range hues load as the angle they are', () => {
  it.each(CASES)('%s loads as %s', async (authored, loaded, h) => {
    const el = make(authored)
    expect(el.value).toBe(loaded)
    expect(same(el.value, authored)).toBeLessThan(1e-6)
    expect(num(el, 'h').value).toBe(h)
    expect(range(el, 'h').value).toBe(h)
  })

  it('el.value = … puts the hue controls at the same angle', async () => {
    const el = make('oklch(70% 40% 100)')
    el.value = 'oklch(70% 40% -110)'
    await nextFrame()
    expect(range(el, 'h').value).toBe('250')
    expect(num(el, 'h').value).toBe('250')
  })

  it('getCoords() reports hues in [0, 360)', () => {
    expect(colorCoords('hsl(390 80% 60%)', 'hsl').coords[0]).toBeCloseTo(30, 9)
    expect(colorCoords('hwb(-90 20% 10%)', 'hwb').coords[0]).toBeCloseTo(270, 9)
    expect(colorCoords('oklch(70% .15 -40)', 'oklch').coords[2]).toBeCloseTo(320, 9)
    expect(colorCoords('lch(60% 40 400)', 'lch').coords[2]).toBeCloseTo(40, 9)
  })
})
