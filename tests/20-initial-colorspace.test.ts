import { describe, it, expect } from 'vitest'
import './setup'
import '../src/index'

describe('initial colorspace', () => {
  it('reflects the property and preserves the incoming value string on first render', () => {
    const el = document.createElement('color-input') as any
    el.setAttribute('value', '#000')
    el.initialColorspace = 'hsl'
    document.body.appendChild(el)

    expect(el.getAttribute('initial-colorspace')).toBe('hsl')
    expect(el.initialColorspace).toBe('hsl')
    expect(el.colorspace).toBe('hsl')
    expect(el.value).toBe('#000')
  })

  it('is attribute-order independent and still yields to an explicit colorspace', () => {
    for (const attrs of [
      [['value', '#000'], ['initial-colorspace', 'hsl']],
      [['initial-colorspace', 'hsl'], ['value', '#000']],
    ]) {
      const el = document.createElement('color-input') as any
      attrs.forEach(([name, value]) => el.setAttribute(name, value))
      document.body.appendChild(el)

      expect(el.colorspace).toBe('hsl')
      expect(el.value).toBe('#000')
    }

    const explicit = document.createElement('color-input') as any
    explicit.setAttribute('value', '#000')
    explicit.setAttribute('initial-colorspace', 'hsl')
    explicit.setAttribute('colorspace', 'oklch')
    document.body.appendChild(explicit)

    expect(explicit.colorspace).toBe('oklch')
  })
})

// Frameworks set `value` as a property, markup sorters move attributes around,
// and app code loads colors long after the element connected
describe('starting colorspace, however the color arrives', () => {
  const settle = () => new Promise((r) => setTimeout(r))
  const make = (steps: (el: any) => void, connectFirst = false) => {
    const el = document.createElement('color-input') as any
    if (connectFirst) document.body.appendChild(el)
    steps(el)
    if (!connectFirst) document.body.appendChild(el)
    return el
  }
  const html = (markup: string) => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    host.innerHTML = markup
    return host.firstElementChild as any
  }
  const opensIn = (el: any, space: string) => {
    expect(el.colorspace).toBe(space)
    expect(el.getAttribute('colorspace')).toBe(space)
    expect(el.shadowRoot.querySelector('.space').value).toBe(space)
  }

  it('initial-colorspace holds when value is set as a property, before or after connecting', () => {
    for (const connectFirst of [false, true]) {
      const a = make((el) => { el.initialColorspace = 'hsl'; el.value = '#3b82f6' }, connectFirst)
      opensIn(a, 'hsl')
      expect(a.value).toBe('#3b82f6')
    }
    const b = make((el) => { el.value = '#3b82f6'; el.setAttribute('initial-colorspace', 'hsl') })
    opensIn(b, 'hsl')
    expect(b.value).toBe('#3b82f6')
  })

  it('initial-colorspace holds for every color loaded later, until another space is picked', () => {
    const el = html('<color-input value="#000" initial-colorspace="hsl"></color-input>')
    for (const color of ['#3b82f6', 'oklch(70% 50% 240)', 'rebeccapurple']) {
      el.value = color
      opensIn(el, 'hsl')
      expect(el.value).toBe(color)
    }
    el.setAttribute('value', '#ff0000')
    opensIn(el, 'hsl')

    const select = el.shadowRoot.querySelector('.space')
    select.value = 'oklch'
    select.dispatchEvent(new Event('change'))
    opensIn(el, 'oklch')
    el.value = '#00ff00'
    opensIn(el, 'hex')
  })

  it('writing the current value back does not leave the initial space', () => {
    const el = html('<color-input value="#000" initial-colorspace="hsl"></color-input>')
    let changes = 0
    el.addEventListener('change', () => changes++)
    el.value = el.value
    opensIn(el, 'hsl')
    expect(changes).toBe(0)
  })

  it('a typed color picks its own space, and a form reset goes back to the initial one', () => {
    const form = document.createElement('form')
    document.body.appendChild(form)
    form.innerHTML = '<color-input name="c" value="#3b82f6" initial-colorspace="hsl"></color-input>'
    const el = form.firstElementChild as any
    const field = el.shadowRoot.querySelector('.text-input')
    field.value = 'oklch(70% 50% 240)'
    field.dispatchEvent(new Event('input'))
    opensIn(el, 'oklch')
    el.formResetCallback()
    opensIn(el, 'hsl')
    expect(el.value).toBe('#3b82f6')
    el.value = '#ff0000'
    opensIn(el, 'hsl')
  })

  it('narrowing the colorspaces list is not a pick: the initial space returns with it', () => {
    const el = html('<color-input value="#000" initial-colorspace="hsl"></color-input>')
    el.colorspaces = 'hex oklch'
    opensIn(el, 'hex')
    el.colorspaces = null
    el.value = '#3b82f6'
    opensIn(el, 'hsl')
  })

  it('a form reset brings back an initial space or default value set after connecting', () => {
    for (const setup of [
      (el: any) => { el.initialColorspace = 'hsl' },
      (el: any) => { el.defaultValue = '#ff0000'; el.initialColorspace = 'hsl' },
      (el: any) => { el.initialColorspace = 'hsl'; el.defaultValue = '#ff0000' },
    ]) {
      const el = html('<color-input value="#3b82f6"></color-input>')
      setup(el)
      el.colorspace = 'oklch'
      el.formResetCallback()
      opensIn(el, 'hsl')
      expect(el.value).toBe(el.defaultValue)
      el.value = '#00ff00'
      opensIn(el, 'hsl')
    }
  })

  it('a reset under an explicit colorspace leaves initial-colorspace out of it', () => {
    const el = html('<color-input value="#3b82f6" colorspace="oklch" initial-colorspace="hsl"></color-input>')
    el.value = '#00ff00'
    opensIn(el, 'hex')
    el.formResetCallback()
    opensIn(el, 'oklch')
    el.defaultValue = '#ff0000'
    el.formResetCallback()
    opensIn(el, 'hex')
  })

  it('undoing a typed color with Escape also undoes the pick', () => {
    const el = html('<color-input value="#3b82f6" initial-colorspace="hsl"></color-input>')
    const field = el.shadowRoot.querySelector('input.info')
    field.dispatchEvent(new Event('focus'))
    field.value = 'oklch(70% 50% 240)'
    field.dispatchEvent(new Event('input'))
    opensIn(el, 'oklch')
    field.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', cancelable: true }))
    opensIn(el, 'hsl')
    field.dispatchEvent(new Event('blur'))
    el.value = '#00ff00'
    opensIn(el, 'hsl')
  })

  it('moving the element keeps the space and the authored string', () => {
    const el = html('<color-input value="#000" initial-colorspace="hsl"></color-input>')
    document.body.appendChild(el)
    opensIn(el, 'hsl')
    expect(el.value).toBe('#000')
  })

  it('takes the same spellings as colorspace', () => {
    opensIn(html('<color-input value="#3b82f6" initial-colorspace="rgb"></color-input>'), 'srgb')
    opensIn(html('<color-input value="#3b82f6" initial-colorspace="HSL"></color-input>'), 'hsl')
  })

  it('respects the colorspaces list: a color it leaves out is converted to the initial space', () => {
    const el = html('<color-input colorspaces="hex hsl" initial-colorspace="hsl" value="#000"></color-input>')
    el.value = 'oklch(62.308% 47.004% 259.815)'
    opensIn(el, 'hsl')
    expect(el.value).toMatch(/^hsl\(/)
    el.value = '#fff'
    opensIn(el, 'hsl')
    expect(el.value).toBe('#fff')
  })

  it('colorspace applies in either attribute or property order', async () => {
    const after = html('<color-input value="#3b82f6" colorspace="oklch"></color-input>')
    const before = html('<color-input colorspace="oklch" value="#3b82f6"></color-input>')
    opensIn(before, 'oklch')
    expect(before.value).toBe(after.value)

    for (const steps of [
      (el: any) => { el.colorspace = 'oklch'; el.value = '#3b82f6' },
      (el: any) => { el.value = '#3b82f6'; el.colorspace = 'oklch' },
      (el: any) => { el.colorspaces = 'lab oklch'; el.value = '#3b82f6'; el.colorspace = 'oklch' },
    ]) {
      const prop = make(steps)
      await settle()
      opensIn(prop, 'oklch')
      expect(prop.value).toBe(after.value)
    }
  })

  it('an aliased colorspace ahead of value does not drop the color', () => {
    const el = html('<color-input colorspace="rgb" value="#ff0000"></color-input>')
    opensIn(el, 'srgb')
    expect(el.getCoords('srgb').coords).toEqual([1, 0, 0])
  })

  it('an unset colorspace property (a framework passing undefined) asks for nothing', () => {
    opensIn(make((el) => { el.colorspace = undefined; el.value = '#3b82f6' }), 'hex')
  })

  it('without either option the value still names the space', () => {
    const el = html('<color-input value="hsl(200 50% 50%)"></color-input>')
    opensIn(el, 'hsl')
    el.value = '#3b82f6'
    opensIn(el, 'hex')
    el.value = 'oklch(70% 50% 240)'
    opensIn(el, 'oklch')
  })
})
