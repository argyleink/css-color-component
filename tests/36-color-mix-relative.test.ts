import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { parse, getColor, deltaE } from 'colorjs.io/fn'
import './setup'
import '../src/index'
import { colorCoords, resolveCSSColor } from '../src/color'

// color-mix() and relative colors (CSS Color 5) are valid CSS colors, but
// colorjs.io can't parse them, so `el.value = 'color-mix(in oklch, red, blue)'`
// was silently ignored: the picker kept its old color. They now load as the
// color the browser computes for them.
//
// jsdom doesn't compute either notation (getComputedStyle echoes the string),
// so this stands in the computed values Chromium 160, Firefox 159 and
// WebKit 27.2 all return (Chromium's digits; the others differ in the 5th).
const COMPUTED: Record<string, string> = {
  'color-mix(in oklch, red, blue)': 'oklch(0.539974 0.285457 326.643)',
  'color-mix(in srgb, red 30%, transparent)': 'color(srgb 1 0 0 / 0.3)',
  'oklch(from red l c h)': 'oklch(0.627966 0.257704 29.2346)',
  'oklch(from red calc(l * 0.5) c h / 0.5)': 'oklch(0.313983 0.257704 29.2346 / 0.5)',
  'rgb(from #123 r g b / 50%)': 'color(srgb 0.0666667 0.133333 0.2 / 0.5)',
  'color(from red display-p3 r g b)': 'color(display-p3 0.91753 0.200241 0.138502)',
  'color-mix(in display-p3, color(display-p3 1 0 0), white)': 'color(display-p3 1.00005 0.499977 0.499967)',
}

// jsdom's style parser also rejects calc() channels and `from`, so it keeps
// these strings for the probe the way a browser's inline style would
const authoredColor = new WeakMap<object, string>()
const styleProto = Object.getPrototypeOf(document.createElement('span').style)
const realSet = styleProto.setProperty
const realGet = styleProto.getPropertyValue
function acceptColor5(this: object, prop: string, value: string, ...rest: any[]) {
  if (prop === 'color' && value in COMPUTED) { authoredColor.set(this, value); return }
  if (prop === 'color') authoredColor.delete(this)
  return realSet.call(this, prop, value, ...rest)
}
function readColor5(this: object, prop: string) {
  return prop === 'color' && authoredColor.has(this) ? authoredColor.get(this) : realGet.call(this, prop)
}

const realGCS = globalThis.getComputedStyle
const computeLikeABrowser = (el: Element, pseudo?: string | null) => {
  const style = realGCS(el, pseudo)
  const authored = (el as HTMLElement).style?.getPropertyValue('color')
  if (!(authored in COMPUTED)) return style
  return new Proxy(style, { get: (t, k) => (k === 'color' ? COMPUTED[authored] : Reflect.get(t, k)) })
}

const same = (a: string, b: string) => deltaE(getColor(parse(a)), getColor(parse(b)), '2000')

function make(value?: string) {
  document.body.innerHTML = value ? `<color-input value="${value}"></color-input>` : '<color-input></color-input>'
  return document.querySelector('color-input') as any
}

describe('color-mix() and relative colors', () => {
  beforeEach(() => {
    vi.stubGlobal('getComputedStyle', computeLikeABrowser)
    styleProto.setProperty = acceptColor5
    styleProto.getPropertyValue = readColor5
  })
  afterEach(() => {
    vi.unstubAllGlobals()
    styleProto.setProperty = realSet
    styleProto.getPropertyValue = realGet
  })

  it.each([
    ['color-mix(in oklch, red, blue)', 'oklch'],
    ['color-mix(in srgb, red 30%, transparent)', 'srgb'],
    ['oklch(from red l c h)', 'oklch'],
    ['oklch(from red calc(l * 0.5) c h / 0.5)', 'oklch'],
    ['rgb(from #123 r g b / 50%)', 'srgb'],
    ['color(from red display-p3 r g b)', 'display-p3'],
    ['color-mix(in display-p3, color(display-p3 1 0 0), white)', 'display-p3'],
  ])('el.value = %s loads the computed color', (authored, space) => {
    const el = make('#123456')
    const changes: any[] = []
    el.addEventListener('change', (e: CustomEvent) => changes.push(e.detail))
    el.value = authored
    expect(el.value).toBe(COMPUTED[authored])
    expect(el.colorspace).toBe(space)
    expect(el.getAttribute('value')).toBe(COMPUTED[authored])
    expect(changes).toHaveLength(1)
    expect(changes[0]).toMatchObject({ value: COMPUTED[authored], colorspace: space })
  })

  it('leaves no probe element behind', () => {
    const el = make()
    const before = document.documentElement.querySelectorAll('*').length
    el.value = 'color-mix(in oklch, red, blue)'
    el.value = 'color-mix(in oklch, red, nonsense)'
    expect(document.documentElement.querySelectorAll('*').length).toBe(before)
  })

  it('keeps the alpha of a relative color', () => {
    const el = make()
    el.value = 'oklch(from red calc(l * 0.5) c h / 0.5)'
    expect(el.getCoords('oklch').alpha).toBeCloseTo(0.5, 6)
  })

  it('a value attribute loads it too', () => {
    const el = make('color-mix(in oklch, red, blue)')
    expect(el.colorspace).toBe('oklch')
    expect(same(el.value, COMPUTED['color-mix(in oklch, red, blue)'])).toBeLessThan(0.01)
  })

  it('typing one into the text field applies it', () => {
    const el = make('#123456')
    const input = el.shadowRoot.querySelector('.text-input') as HTMLInputElement
    input.value = 'color-mix(in oklch, red, blue)'
    input.dispatchEvent(new Event('input'))
    expect(el.hasAttribute('data-error')).toBe(false)
    expect(el.value).toBe(COMPUTED['color-mix(in oklch, red, blue)'])
    expect(el.colorspace).toBe('oklch')
  })

  it('defaultValue and form reset accept one', () => {
    const el = make('#123456')
    el.defaultValue = 'oklch(from red l c h)'
    expect(el.defaultValue).toBe(COMPUTED['oklch(from red l c h)'])
  })

  it('getCoords() and colorCoords() read one', () => {
    const c = colorCoords('color-mix(in oklch, red, blue)', 'oklch')
    expect(c.coords[0]).toBeCloseTo(0.539974, 6)
    expect(c.coords[2]).toBeCloseTo(326.643, 3)
  })

  it.each([
    'color-mix(in oklch, var(--brand), blue)',
    'color-mix(in oklch, currentcolor, blue)',
    'oklch(from currentcolor l c h)',
    'color-mix(in oklch, Canvas, blue)',
    'color-mix(in srgb, red, Window)',
    'rgb(from ButtonHighlight r g b)',
    'color-mix(in srgb, -webkit-link, red)',
    'color-mix(in oklch, light-dark(red, blue), white)',
    'color-mix(in oklch, red, nonsense)',
  ])('ignores %s (depends on where it is used, or invalid)', (authored) => {
    const el = make('#123456')
    el.value = authored
    expect(el.value).toBe('#123456')
    expect(resolveCSSColor(authored)).toBe(authored)
  })

  it('leaves colors colorjs.io already parses alone', () => {
    for (const c of ['red', '#abc', 'oklch(50% 0.1 120)', 'color(display-p3 1 0 0)']) {
      expect(resolveCSSColor(c)).toBe(c)
    }
  })
})

describe('without a browser that computes them', () => {
  it('an unresolved color-mix() is still ignored, not thrown', () => {
    const el = make('#123456')
    expect(() => { el.value = 'color-mix(in oklch, red, blue)' }).not.toThrow()
    expect(el.value).toBe('#123456')
  })
})
