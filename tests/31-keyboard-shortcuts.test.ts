import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import './setup'
import '../src/index'

// #8: C copies the value, I opens the eyedropper, while focus is in the panel

function makeEl(value = 'oklch(70% 0.15 250)') {
  const el = document.createElement('color-input') as any
  el.setAttribute('value', value)
  document.body.appendChild(el)
  el.show()
  return el
}

function press(target: Element, key: string, init: KeyboardEventInit = {}) {
  const ev = new KeyboardEvent('keydown', { key, bubbles: true, composed: true, cancelable: true, ...init })
  target.dispatchEvent(ev)
  return ev
}

const $ = (el: any, sel: string) => el.shadowRoot.querySelector(sel) as HTMLElement

describe('keyboard shortcuts (#8)', () => {
  let writeText: any
  let open: any

  beforeEach(() => {
    writeText = vi.fn(() => Promise.resolve())
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    open = vi.fn(() => Promise.resolve({ sRGBHex: '#ff0000' }))
    ;(window as any).EyeDropper = class { open = open }
  })
  afterEach(() => {
    delete (window as any).EyeDropper
    document.body.innerHTML = ''
    document.getSelection()?.removeAllRanges()
  })

  it('C on the area picker copies the current value and shows "Copied!"', async () => {
    const el = makeEl()
    const ev = press($(el, '.area-picker'), 'c')
    await new Promise(r => setTimeout(r, 0))
    expect(ev.defaultPrevented).toBe(true)
    expect(writeText).toHaveBeenCalledWith(el.value)
    expect($(el, '.copy-message').classList.contains('show')).toBe(true)
  })

  it('C on a channel slider copies too', () => {
    const el = makeEl()
    press($(el, '.controls input[type="range"]'), 'C', { shiftKey: true })
    expect(writeText).toHaveBeenCalledWith(el.value)
  })

  it('Cmd/Ctrl+C copies the value when no text is selected', () => {
    const el = makeEl()
    press($(el, '.area-picker'), 'c', { metaKey: true })
    press($(el, '.area-picker'), 'c', { ctrlKey: true })
    expect(writeText).toHaveBeenCalledTimes(2)
  })

  it('Cmd/Ctrl+C leaves a real text selection to the native copy', () => {
    const el = makeEl()
    const p = document.createElement('p')
    p.textContent = 'selected words'
    document.body.append(p)
    const range = document.createRange()
    range.selectNodeContents(p)
    document.getSelection()!.addRange(range)
    const ev = press($(el, '.area-picker'), 'c', { ctrlKey: true })
    expect(ev.defaultPrevented).toBe(false)
    expect(writeText).not.toHaveBeenCalled()
  })

  it('typing in text, number and select fields never triggers a shortcut', () => {
    const el = makeEl()
    for (const sel of ['input.info', '.controls input[type="number"]', 'select.space']) {
      const ev = press($(el, sel), 'c')
      press($(el, sel), 'i')
      expect(ev.defaultPrevented, sel).toBe(false)
    }
    expect(writeText).not.toHaveBeenCalled()
    expect(open).not.toHaveBeenCalled()
  })

  it('Ctrl+Shift+C, Alt+C and key repeats are left alone', () => {
    const el = makeEl()
    press($(el, '.area-picker'), 'C', { ctrlKey: true, shiftKey: true })
    press($(el, '.area-picker'), 'c', { altKey: true })
    press($(el, '.area-picker'), 'c', { repeat: true })
    expect(writeText).not.toHaveBeenCalled()
  })

  it('I opens the eyedropper and applies the picked color', async () => {
    const el = makeEl('#00ff00')
    el.colorspace = 'hex'
    const changes: string[] = []
    el.addEventListener('change', (e: CustomEvent) => changes.push(e.detail.value))
    press($(el, '.area-picker'), 'i')
    expect(open).toHaveBeenCalledTimes(1)
    await new Promise(r => setTimeout(r, 0))
    expect(el.value).toBe('#f00')
    expect(changes[changes.length - 1]).toBe('#f00')
  })

  it('I does nothing (and is not announced) without EyeDropper support', () => {
    delete (window as any).EyeDropper
    const el = makeEl()
    const ev = press($(el, '.area-picker'), 'i')
    expect(ev.defaultPrevented).toBe(false)
    expect($(el, '.eyedropper-btn').hasAttribute('aria-keyshortcuts')).toBe(false)
  })

  // Safari 17's getComposedRanges(...shadowRoots) throws on the options object
  function variadicOnly(collapsed: boolean) {
    const sel = document.getSelection() as any
    sel.getComposedRanges = (...roots: unknown[]) => {
      if (!(roots[0] instanceof ShadowRoot)) throw new TypeError('Argument 1 must be an instance of ShadowRoot')
      return [{ collapsed }]
    }
    return () => { delete sel.getComposedRanges }
  }

  it('Cmd/Ctrl+C still copies with the older variadic getComposedRanges', () => {
    const restore = variadicOnly(true)
    try {
      const el = makeEl()
      const ev = press($(el, '.area-picker'), 'c', { metaKey: true })
      expect(ev.defaultPrevented).toBe(true)
      expect(writeText).toHaveBeenCalledWith(el.value)
    } finally { restore() }
  })

  it('a shadow selection seen through the variadic getComposedRanges keeps native copy', () => {
    const restore = variadicOnly(false)
    try {
      const el = makeEl()
      const ev = press($(el, '.area-picker'), 'c', { ctrlKey: true })
      expect(ev.defaultPrevented).toBe(false)
      expect(writeText).not.toHaveBeenCalled()
    } finally { restore() }
  })

  it('buttons advertise their shortcuts', () => {
    const el = makeEl()
    expect($(el, '.copy-btn').getAttribute('aria-keyshortcuts')).toBe('C')
    expect($(el, '.copy-btn').title).toBe('Copy color (C)')
    expect($(el, '.eyedropper-btn').getAttribute('aria-keyshortcuts')).toBe('I')
  })
})
