import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import './setup'
import '../src/index'

// Moving the element (appendChild elsewhere) runs connectedCallback again;
// every listener wired there must not stack a second copy.
describe('re-attaching the element', () => {
  let el: any
  let home: HTMLElement
  let parking: HTMLElement
  const writeText = vi.fn(() => Promise.resolve())

  const move = (times: number) => {
    for (let i = 0; i < times; i++) {
      parking.appendChild(el)
      home.appendChild(el)
    }
  }
  const toggleCommand = () => {
    const ev = new Event('command') as any
    ev.command = 'toggle-popover'
    el.dispatchEvent(ev)
  }

  beforeEach(() => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    writeText.mockClear()
    home = document.createElement('div')
    parking = document.createElement('div')
    document.body.append(home, parking)
    el = document.createElement('color-input')
    el.setAttribute('value', 'oklch(70% 0.15 250)')
    home.appendChild(el)
  })

  afterEach(() => {
    home.remove()
    parking.remove()
  })

  it('copies once per click after being moved', async () => {
    move(3)
    el.shadowRoot.querySelector('button.copy-btn').click()
    await Promise.resolve()
    expect(writeText).toHaveBeenCalledTimes(1)
  })

  it('emits one change per edit of the footer value after being moved', () => {
    move(2)
    const changes = vi.fn()
    el.addEventListener('change', changes)
    const info = el.shadowRoot.querySelector('input.info') as HTMLInputElement
    info.value = 'red'
    info.dispatchEvent(new Event('input'))
    expect(changes).toHaveBeenCalledTimes(1)
  })

  it('emits one open event per show after being moved', () => {
    move(2)
    const opens = vi.fn()
    el.addEventListener('open', opens)
    el.show()
    expect(opens).toHaveBeenCalledTimes(1)
  })

  it('opens on the first toggle command after being removed while open', () => {
    el.show()
    el.remove()
    home.appendChild(el)
    const opens = vi.fn()
    const closes = vi.fn()
    el.addEventListener('open', opens)
    el.addEventListener('close', closes)
    toggleCommand()
    expect(closes).not.toHaveBeenCalled()
    expect(opens).toHaveBeenCalledTimes(1)
  })

  it('keeps the open state through an atomic moveBefore', () => {
    // moveBefore() runs connectedMoveCallback instead of disconnect + connect
    // when the element defines it (jsdom has no moveBefore, so call it as the
    // engine would); the panel stays open and one toggle command closes it
    expect(typeof el.connectedMoveCallback).toBe('function')
    el.show()
    el.connectedMoveCallback()
    const closes = vi.fn()
    el.addEventListener('close', closes)
    toggleCommand()
    expect(closes).toHaveBeenCalledTimes(1)
  })

  it('opens on the first toggle command after a moveBefore that hid the panel', () => {
    // Firefox's moveBefore hides an open popover without a toggle event
    el.show()
    const panel = el.shadowRoot.querySelector('.panel') as HTMLElement
    panel.setAttribute('hidden', '')
    el.connectedMoveCallback()
    const opens = vi.fn()
    el.addEventListener('open', opens)
    toggleCommand()
    expect(opens).toHaveBeenCalledTimes(1)
  })

  it('leaves no window listeners behind when removed mid-drag', () => {
    el.show()
    const range = el.shadowRoot.querySelector('.controls input[type="range"]') as HTMLInputElement
    const added: Array<{ type: string, signal?: AbortSignal }> = []
    const spy = vi.spyOn(window, 'addEventListener').mockImplementation(function (this: Window, type: string, _l: any, opts?: any) {
      added.push({ type, signal: typeof opts === 'object' ? opts?.signal : undefined })
    } as any)
    try {
      range.dispatchEvent(new Event('pointerdown', { bubbles: true, composed: true }))
    } finally {
      spy.mockRestore()
    }
    expect(added.map(a => a.type).sort()).toEqual(['pointercancel', 'pointerup'])
    el.remove()
    expect(added.every(a => a.signal?.aborted)).toBe(true)
  })

  it('drops the drag-time footer padding when removed mid-drag', async () => {
    el.colorspace = 'oklch'
    el.value = 'oklch(66% 12% 344)'
    const info = el.shadowRoot.querySelector('input.info') as HTMLInputElement
    const frame = () => new Promise(r => requestAnimationFrame(() => r(null)))
    const setChroma = (v: number) => {
      const range = el.shadowRoot.querySelector('.controls input[type=range].ch-c') as HTMLInputElement
      range.value = String(v)
      range.dispatchEvent(new Event('input', { bubbles: true }))
    }
    el.shadowRoot.querySelector('.controls input[type=range].ch-c')
      .dispatchEvent(new Event('pointerdown', { bubbles: true }))
    setChroma(40)
    await frame()
    setChroma(5)
    await frame()
    expect(info.value).toContain(' ') // held mid-drag
    el.remove()
    home.appendChild(el)
    const after = el.shadowRoot.querySelector('input.info') as HTMLInputElement
    expect(after.value).toBe(el.value)
    expect(after.value).not.toContain(' ')
  })
})
