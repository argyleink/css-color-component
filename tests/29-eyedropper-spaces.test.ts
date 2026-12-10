import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import './setup'
import '../src/index'

// The eyedropper always hands back sRGB hex; the picker converts it into the
// space being edited. display-p3 and a98-rgb used to throw inside that
// conversion (their CSS names aren't colorjs ids) and the pick was dropped
let picked = '#ff0000'
const original = (window as any).EyeDropper
beforeAll(() => {
  (window as any).EyeDropper = class { async open() { return { sRGBHex: picked } } }
})
afterAll(() => { (window as any).EyeDropper = original })

async function pick(start: string, hex: string, attrs = '') {
  document.body.innerHTML = `<color-input value="${start}" ${attrs}></color-input>`
  const el = document.querySelector('color-input') as any
  const changes: any[] = []
  el.addEventListener('change', (e: CustomEvent) => changes.push(e.detail))
  picked = hex
  const btn = el.shadowRoot.querySelector('button.eyedropper-btn') as HTMLButtonElement
  expect(btn.hidden).toBe(false)
  btn.click()
  await new Promise(r => setTimeout(r, 0))
  return { el, changes }
}

describe('eyedropper picks land in the current color space', () => {
  it.each([
    ['color(display-p3 0.2 0.4 0.6)', 'display-p3', /^color\(display-p3 9\d% [0-9]+% [0-9]+%\)$/],
    ['color(a98-rgb 0.2 0.4 0.6)', 'a98-rgb', /^color\(a98-rgb 8\d% [0-9]+% [0-9]+%\)$/],
    ['color(rec2020 0.2 0.4 0.6)', 'rec2020', /^color\(rec2020 8\d% [0-9]+% [0-9]+%\)$/],
    ['oklch(50% 50% 120)', 'oklch', /^oklch\(6\d% \d+% \d+\)$/],
    ['hsl(120 50% 50%)', 'hsl', /^hsl\(0 100% 50%\)$/],
    ['#123456', 'hex', /^#f00$/],
  ])('%s', async (start, space, expected) => {
    const { el, changes } = await pick(start, '#ff0000')
    expect(el.colorspace).toBe(space)
    expect(el.value).toMatch(expected)
    expect(el.getAttribute('value')).toBe(el.value)
    expect(changes).toHaveLength(1)
    expect(changes[0].value).toBe(el.value)
  })

  it('updates the sliders and number fields for a display-p3 pick', async () => {
    const { el } = await pick('color(display-p3 0.2 0.4 0.6)', '#00ff00')
    const g = el.shadowRoot.querySelector('.controls input[type="number"].ch-g') as HTMLInputElement
    const r = el.shadowRoot.querySelector('.controls input[type="number"].ch-r') as HTMLInputElement
    // sRGB green is inside display-p3: g near 97%, r near 46%
    expect(Number(g.value)).toBeGreaterThan(90)
    expect(Number(r.value)).toBeGreaterThan(40)
    expect(Number(r.value)).toBeLessThan(50)
  })

  it('keeps no-hex-shorten hex at 6 digits', async () => {
    const { el } = await pick('#123456', '#ffffff', 'no-hex-shorten')
    expect(el.value).toBe('#ffffff')
  })
})
