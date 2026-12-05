import { describe, it, expect, afterEach } from 'vitest'
import './setup'
import '../src/index'

// Issue #34: `colorspaces` limits the colorspace menu to the spaces a page
// wants to offer, in the order it lists them

function mount(attrs: Record<string, string>) {
  const el = document.createElement('color-input') as any
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
  document.body.appendChild(el)
  return el
}

const select = (el: any) => el.shadowRoot.querySelector('select.space') as HTMLSelectElement
const options = (el: any) => [...select(el).options].map(o => o.value)

function commitText(el: any, text: string) {
  const input = el.shadowRoot.querySelector('.text-input') as HTMLInputElement
  input.value = text
  input.dispatchEvent(new Event('input'))
  input.dispatchEvent(new Event('change'))
}

afterEach(() => { document.body.innerHTML = '' })

describe('colorspaces (#34)', () => {
  it('offers every space, grouped, when unset', () => {
    const el = mount({ value: 'oklch(70% 50% 200)' })
    expect(options(el)).toHaveLength(16)
    expect(select(el).querySelectorAll('optgroup')).toHaveLength(3)
    expect(el.colorspaces).toHaveLength(16)
  })

  it('offers only the listed spaces, in list order, without groups', () => {
    const el = mount({ colorspaces: 'oklch hex rgb hsl', value: 'oklch(70% 50% 200)' })
    expect(options(el)).toEqual(['oklch', 'hex', 'srgb', 'hsl'])
    expect(select(el).querySelector('optgroup')).toBeNull()
    expect(select(el).options[2].textContent).toBe('rgb')
    expect(select(el).value).toBe('oklch')
    expect(select(el).hidden).toBe(false)
  })

  it('accepts commas, any case, drops unknown names and repeats', () => {
    const el = mount({ colorspaces: 'HEX, oklch,foo, hex', value: '#ff0000' })
    expect(el.colorspaces).toEqual(['hex', 'oklch'])
    el.setAttribute('colorspaces', 'nope nada')
    expect(el.colorspaces).toHaveLength(16)
    expect(options(el)).toHaveLength(16)
  })

  it('reflects between the attribute and the colorspaces property', () => {
    const el = mount({ value: '#ff0000' })
    el.colorspaces = ['hex', 'RGB', 'oklch']
    expect(el.getAttribute('colorspaces')).toBe('hex srgb oklch')
    el.colorspaces = 'hsl, hex'
    expect(el.getAttribute('colorspaces')).toBe('hsl hex')
    el.colorspaces = null
    expect(el.hasAttribute('colorspaces')).toBe(false)
    el.colorspaces = []
    expect(el.hasAttribute('colorspaces')).toBe(false)
  })

  it('edits a value from an unlisted space in the first listed space', () => {
    const el = mount({ colorspaces: 'hex oklch', value: 'rgb(255 0 0)' })
    expect(el.colorspace).toBe('hex')
    expect(el.value).toBe('#f00')
    expect(el.getAttribute('value')).toBe('#f00')
    expect(select(el).value).toBe('hex')
  })

  it('works whichever attribute the parser hands over first', () => {
    document.body.innerHTML = `
      <color-input id="a" value="rgb(0 0 255)" colorspaces="oklch hsl"></color-input>
      <color-input id="b" colorspaces="oklch hsl" value="rgb(0 0 255)"></color-input>
      <color-input id="c" colorspaces="hsl"></color-input>`
    const a = document.getElementById('a') as any
    const b = document.getElementById('b') as any
    const c = document.getElementById('c') as any
    expect(a.colorspace).toBe('oklch')
    expect(b.colorspace).toBe('oklch')
    expect(a.value).toBe(b.value)
    expect(a.value).toMatch(/^oklch\(/)
    // no value: the default color, converted to the only offered space
    expect(c.colorspace).toBe('hsl')
    expect(c.value).toMatch(/^hsl\(/)
    expect(c.getAttribute('colorspace')).toBe('hsl')
  })

  it('keeps the color lossless across switches from a converted value', () => {
    const el = mount({ colorspaces: 'oklch hex', value: 'rgb(59 130 246)' })
    expect(el.colorspace).toBe('oklch')
    el.colorspace = 'hex'
    expect(el.value).toBe('#3b82f6')
  })

  it('ignores a colorspace that is not offered', () => {
    const el = mount({ colorspaces: 'hex hsl', value: '#00ff00' })
    let changes = 0
    el.addEventListener('change', () => changes++)
    el.colorspace = 'oklch'
    expect(el.colorspace).toBe('hex')
    el.setAttribute('colorspace', 'lab')
    expect(el.colorspace).toBe('hex')
    expect(el.getAttribute('colorspace')).toBe('hex')
    expect(changes).toBe(0)
    el.colorspace = 'hsl'
    expect(el.colorspace).toBe('hsl')
    expect(changes).toBe(1)
  })

  it('moves the value property and typed text into an offered space', () => {
    const el = mount({ colorspaces: 'hsl hex', value: '#000000' })
    el.value = 'oklch(100% 0 0)'
    expect(el.colorspace).toBe('hsl')
    expect(el.value).toMatch(/^hsl\(/)
    commitText(el, 'lab(50 0 0)')
    expect(el.colorspace).toBe('hsl')
    expect(el.value).toMatch(/^hsl\(/)
    commitText(el, '#123456')
    expect(el.colorspace).toBe('hex')
    expect(el.value).toBe('#123456')
  })

  it('lands grays from other spaces on the same gray in the offered space', () => {
    const el = mount({ colorspaces: 'hex lch', value: '#000' })
    for (const [src, hex] of [
      ['oklch(0% 0 0)', '#000'], ['lab(50 0 0)', '#777'], ['oklch(100% 0 0)', '#fff'],
      ['hsl(0 0% 40%)', '#666'], ['color(display-p3 1 1 1)', '#fff'], ['lch(50% 0 0)', null],
    ] as const) {
      el.value = src
      if (hex) {
        expect(el.colorspace).toBe('hex')
        expect(el.value, src).toBe(hex)
      } else {
        expect(el.colorspace).toBe('lch')
      }
    }
    // an offered polar space keeps a gray's chroma at 0 (no powerless-hue noise)
    el.colorspaces = 'lch'
    el.value = 'rgb(128 128 128)'
    const [l, c] = el.getCoords().coords
    expect(c).toBeCloseTo(0, 6)
    expect(l).toBeGreaterThan(50)
    expect(l).toBeLessThan(56)
  })

  it('moves the current color when its space leaves the list, and hides a one-space menu', () => {
    const el = mount({ value: 'oklch(70% 50% 200)' })
    const events: any[] = []
    el.addEventListener('change', (e: CustomEvent) => events.push(e.detail))
    el.colorspaces = 'hex'
    expect(el.colorspace).toBe('hex')
    expect(el.value).toMatch(/^#[0-9a-f]{3,8}$/)
    expect(events).toHaveLength(1)
    expect(events[0].colorspace).toBe('hex')
    expect(options(el)).toEqual(['hex'])
    expect(select(el).hidden).toBe(true)
    el.colorspaces = null
    expect(options(el)).toHaveLength(16)
    expect(select(el).hidden).toBe(false)
    expect(el.colorspace).toBe('hex')
  })

  it('ignores an initial-colorspace that is not offered', () => {
    const el = mount({ colorspaces: 'hex hsl', 'initial-colorspace': 'oklch' })
    expect(el.colorspace).toBe('hex')
    const ok = mount({ colorspaces: 'hex hsl', 'initial-colorspace': 'hsl' })
    expect(ok.colorspace).toBe("hsl")
    expect(ok.value).toMatch(/^hsl\(/)
  })

  it('keeps the authored color when colorspaces comes before value or colorspace in markup', () => {
    document.body.innerHTML = `
      <color-input id="a" colorspaces="hex hsl" value="lab(50% 40 30)" colorspace="lab"></color-input>
      <color-input id="b" colorspace="lab" colorspaces="hsl hex" value="lab(50% 40 30)"></color-input>`
    const a = document.getElementById('a') as any
    const b = document.getElementById('b') as any
    expect(a.value).toBe('#bb5846')
    expect(a.getAttribute('colorspace')).toBe('hex')
    expect(b.value).toMatch(/^hsl\(9 /)
    expect(b.getAttribute('value')).toBe(b.value)
    expect(b.getAttribute('colorspace')).toBe('hsl')
    expect(select(b).value).toBe('hsl')
  })

  it('a form reset lands in an offered space after the list narrows', () => {
    const form = document.createElement('form')
    form.innerHTML = '<color-input name="c" value="lab(50% 40 30)"></color-input>'
    document.body.appendChild(form)
    const el = form.firstElementChild as any
    el.colorspaces = 'hex hsl'
    el.value = '#123456'
    el.formResetCallback() // jsdom's form.reset() skips form-associated custom elements
    expect(el.colorspace).toBe('hex')
    expect(el.value).toBe('#bb5846')
    expect(select(el).value).toBe('hex')
  })

  it('moves focus off the menu when the list shrinks to one space', () => {
    const el = mount({ value: '#3b82f6' })
    select(el).focus()
    expect(el.shadowRoot.activeElement).toBe(select(el))
    el.colorspaces = 'lab'
    expect(select(el).hidden).toBe(true)
    expect(el.shadowRoot.activeElement).toBe(el.shadowRoot.querySelector('input.info'))
  })
})
