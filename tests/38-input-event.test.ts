import { describe, it, expect, afterEach, vi } from 'vitest'
import './setup'
import '../src/index'

// Like <input type="color">: edits fire `input` on the host with `value`
// already updated, code never does. The area fired none at all, and what
// reached the page from the sliders and fields was their own composed native
// event, one step before `value` caught up.

type Seen = { type: string; value: string; detail?: any; composed: boolean }

function make(value: string, attrs = '') {
  document.body.innerHTML = `<form><color-input value="${value}" ${attrs}></color-input></form>`
  const el = document.querySelector('color-input') as any
  const seen: Seen[] = []
  const log = (e: Event) => seen.push({ type: e.type, value: el.value, detail: (e as CustomEvent).detail, composed: e.composed })
  // From an ancestor, as a delegating framework listens
  document.body.addEventListener('input', log, { signal: ac.signal })
  document.body.addEventListener('change', log, { signal: ac.signal })
  return { el, seen, $: <T extends HTMLElement>(s: string) => el.shadowRoot.querySelector(s) as T }
}
let ac = new AbortController()
const frame = () => new Promise(r => requestAnimationFrame(() => r(0)))
// What a browser dispatches on an edited form control: composed, bubbling
const native = (el: HTMLInputElement, value: string) => {
  el.value = value
  el.dispatchEvent(new Event('input', { bubbles: true, composed: true }))
}
const types = (seen: Seen[]) => seen.map(s => s.type)

afterEach(() => { ac.abort(); ac = new AbortController(); document.body.innerHTML = ''; vi.unstubAllGlobals() })

describe('input event', () => {
  it('slider: one input, value already current, then change', async () => {
    const { el, seen, $ } = make('oklch(70% 50% 30)')
    native($('input[type="range"].ch-h'), '120')
    await frame()
    expect(types(seen)).toEqual(['input', 'change'])
    expect(seen[0].value).toBe('oklch(70% 50% 120)')
    expect(seen[0].detail).toEqual(seen[1].detail)
    expect(seen[0].detail.value).toBe(el.value)
    expect(seen[0].composed).toBe(true)
  })

  it('area: fires on arrow keys and on each drag step that moves the color, not on release', () => {
    const { el, seen, $ } = make('oklch(70% 50% 30)')
    const area = $('.area-picker')
    area.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true, cancelable: true }))
    expect(types(seen)).toEqual(['input', 'change'])
    expect(seen[0].value).not.toBe('oklch(70% 50% 30)')

    seen.length = 0
    area.setPointerCapture = () => { }
    area.getBoundingClientRect = () => ({ left: 0, top: 0, right: 100, bottom: 100, width: 100, height: 100, x: 0, y: 0 }) as DOMRect
    const pointer = (type: string, clientX: number, clientY: number) => {
      const e = new MouseEvent(type, { bubbles: true, cancelable: true, button: 0, clientX, clientY })
      Object.defineProperty(e, 'pointerId', { value: 1 })
      area.dispatchEvent(e)
    }
    pointer('pointerdown', 20, 80)
    pointer('pointermove', 40, 60)
    pointer('pointermove', 40, 60) // same spot: nothing new to say
    pointer('pointerup', 40, 60)
    const inputs = seen.filter(s => s.type === 'input')
    expect(inputs.length).toBe(2)
    expect(inputs[0].value).not.toBe(inputs[1].value)
    expect(inputs[1].value).toBe(el.value)
  })

  it('text fields: fires for a valid color, stays quiet for text that is not one', () => {
    const { seen, $ } = make('oklch(70% 50% 30)')
    native($('.info'), 'nope(')
    native($('.text-input'), 'nope(')
    expect(seen).toEqual([])
    native($('.info'), 'hsl(200 80% 40%)')
    native($('.text-input'), 'hsl(20 80% 40%)')
    expect(types(seen)).toEqual(['input', 'change', 'input', 'change'])
    expect(seen[0].value).toBe('hsl(200 80% 40%)')
    expect(seen[2].value).toBe('hsl(20 80% 40%)')
  })

  it('Escape undoing a footer edit fires input with the restored color', () => {
    const { seen, $ } = make('oklch(70% 50% 30)')
    const info = $<HTMLInputElement>('.info')
    info.dispatchEvent(new Event('focus'))
    native(info, 'hsl(200 80% 40%)')
    seen.length = 0
    info.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
    expect(types(seen)).toEqual(['input', 'change'])
    expect(seen[0].value).toBe('oklch(70% 50% 30)')
  })

  it('colorspace menu: one input with the converted value', () => {
    const { el, seen, $ } = make('#3b82f6')
    const select = $<HTMLSelectElement>('select.space')
    select.value = 'hsl'
    select.dispatchEvent(new Event('input', { bubbles: true, composed: true }))
    select.dispatchEvent(new Event('change', { bubbles: true }))
    expect(types(seen)).toEqual(['input', 'change'])
    expect(seen[0].value).toMatch(/^hsl\(/)
    expect(seen[0].value).toBe(el.value)
  })

  it('eyedropper pick fires input', async () => {
    vi.stubGlobal('EyeDropper', class { async open() { return { sRGBHex: '#ff0000' } } })
    const { seen, $ } = make('#3b82f6')
    $('button.eyedropper-btn').click()
    await new Promise(r => setTimeout(r))
    expect(types(seen)).toEqual(['input', 'change'])
    expect(seen[0].value).toBe('#f00')
  })

  it('code never fires input: value, colorspace, attributes, form reset', () => {
    const { el, seen } = make('#3b82f6')
    el.value = 'hsl(200 80% 40%)'
    el.colorspace = 'oklch'
    el.setAttribute('value', '#f00')
    el.closest('form').reset()
    el.formResetCallback()
    expect(seen.length).toBeGreaterThan(0)
    expect(types(seen)).not.toContain('input')
  })

  it('an input listener that writes value back does not loop', async () => {
    const { el, seen, $ } = make('oklch(70% 50% 30)')
    el.addEventListener('input', () => { el.value = el.value })
    native($('input[type="range"].ch-h'), '120')
    await frame()
    expect(types(seen)).toEqual(['input', 'change'])
  })
})
