import { describe, it, expect, afterEach } from 'vitest'
import './setup'
import '../src/index'

// Each channel row is a one-letter <label> beside a range and a number field.
// The label neither wrapped nor pointed at them, so all eight controls had no
// accessible name: a screen reader read "slider, 70" four times over.

function make(value: string, attrs: Record<string, string> = {}) {
  const el = document.createElement('color-input') as any
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
  el.setAttribute('value', value)
  document.body.appendChild(el)
  return el
}

const rows = (el: any) =>
  [...el.shadowRoot.querySelectorAll('.control')].map((g: Element) => {
    const range = g.querySelector('input[type="range"]') as HTMLInputElement
    const num = g.querySelector('input[type="number"]') as HTMLInputElement
    const lab = g.querySelector('label') as HTMLLabelElement
    return { range, num, lab }
  })

describe('channel controls have accessible names and values', () => {
  let el: any
  afterEach(() => el?.remove())

  const cases: Array<[string, string, string[]]> = [
    ['oklch', 'oklch(70% 0.15 30)', ['Lightness', 'Chroma', 'Hue', 'Alpha']],
    ['oklab', 'oklab(70% 0.1 -0.1)', ['Lightness', 'A (green-red axis)', 'B (blue-yellow axis)', 'Alpha']],
    ['hsl', 'hsl(30 50% 50%)', ['Hue', 'Saturation', 'Lightness', 'Alpha']],
    ['hwb', 'hwb(30 10% 20%)', ['Hue', 'Whiteness', 'Blackness', 'Alpha']],
    ['srgb', 'rgb(10 20 30)', ['Red', 'Green', 'Blue', 'Alpha']],
  ]
  for (const [space, value, names] of cases) {
    it(`names every ${space} slider and number field by its channel`, () => {
      el = make(value)
      const r = rows(el)
      expect(r.map(x => x.range.getAttribute('aria-label'))).toEqual(names)
      expect(r.map(x => x.num.getAttribute('aria-label'))).toEqual(names)
      // the letter is the slider's <label>
      for (const { range, lab } of r) {
        expect(lab.htmlFor).toBe(range.id)
        expect(el.shadowRoot.getElementById(range.id)).toBe(range)
      }
    })
  }

  it('gives sliders a value with its unit', () => {
    el = make('oklch(70% 0.2 30 / 50%)')
    const [L, C, H, A] = rows(el).map(x => x.range.getAttribute('aria-valuetext'))
    expect(L).toBe('70%')
    expect(C).toBe('50%')
    expect(H).toBe('30 degrees')
    expect(A).toBe('50%')
    // number fields carry the same text; their visual unit sups are hidden
    expect(rows(el).map(x => x.num.getAttribute('aria-valuetext'))).toEqual(['70%', '50%', '30 degrees', '50%'])
    expect(el.shadowRoot.querySelectorAll('.num-wrapper sup:not([aria-hidden="true"])').length).toBe(0)
  })

  it('lab a/b read as signed numbers without a unit', () => {
    el = make('oklab(60% -0.12 0.05)')
    const [, a, b] = rows(el).map(x => x.range.getAttribute('aria-valuetext'))
    expect(a).toBe('-0.12')
    expect(b).toBe('0.05')
    // the a field shows 0.12 with the minus in a sup; it must not read as +0.12
    const aNum = rows(el)[1].num
    expect(aNum.value).toBe('.12')
    expect(aNum.getAttribute('aria-valuetext')).toBe('-0.12')
  })

  it('keeps aria-valuetext in step with slider input, arrow keys and el.value', async () => {
    el = make('oklch(70% 0.15 30)')
    const { range: L, num: Ln } = rows(el)[0]
    L.value = '42'
    L.dispatchEvent(new Event('input', { bubbles: true }))
    expect(L.getAttribute('aria-valuetext')).toBe('42%')
    expect(Ln.getAttribute('aria-valuetext')).toBe('42%')

    Ln.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', shiftKey: true, bubbles: true, cancelable: true }))
    expect(L.getAttribute('aria-valuetext')).toBe('52%')

    el.value = 'oklch(25% 0.15 30)'
    await new Promise(r => setTimeout(r, 50))
    expect(rows(el)[0].range.getAttribute('aria-valuetext')).toBe('25%')
  })
})
