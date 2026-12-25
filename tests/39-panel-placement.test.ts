import { describe, it, expect, afterEach, vi } from 'vitest'
import './setup'

// The stylesheet anchors the panel to the built-in trigger. Opened from another
// element, script-set left/top were then counted from the trigger's
// position-area (about 1000px from the button), and a panel taller than the
// viewport was re-measured as "fits" while clamped, so it moved every frame.
// jsdom has no layout: give the panel a natural height that its max-height caps.

vi.hoisted(() => {
  (globalThis as any).CSS ??= {}
  const orig = (globalThis as any).CSS.supports;
  (globalThis as any).CSS.supports = (...a: string[]) => a[0] === 'anchor-name: --a' || !!orig?.(...a)
})
import '../src/index'

const NATURAL = { width: 304, height: 400 }
const frame = () => new Promise(r => requestAnimationFrame(() => r(0)))
const rect = (left: number, top: number, width: number, height: number) =>
  ({ left, top, width, height, right: left + width, bottom: top + height, x: left, y: top }) as DOMRect

function make(viewport: [number, number], trigger: DOMRect) {
  vi.stubGlobal('innerWidth', viewport[0])
  vi.stubGlobal('innerHeight', viewport[1])
  document.body.innerHTML = '<color-input value="oklch(70% 50% 30)"></color-input>'
  const el = document.querySelector('color-input') as any
  const panel = el.shadowRoot.querySelector('.panel') as HTMLElement
  panel.style.setProperty('position', 'fixed')
  const height = () => Math.min(NATURAL.height, parseFloat(panel.style.maxHeight) || Infinity)
  Object.defineProperty(panel, 'offsetWidth', { get: () => NATURAL.width })
  Object.defineProperty(panel, 'offsetHeight', { get: height })
  panel.getBoundingClientRect = () => rect(parseFloat(panel.style.left) || 0, parseFloat(panel.style.top) || 0, NATURAL.width, height())
  el.shadowRoot.querySelector('button.trigger').getBoundingClientRect = () => trigger
  const button = document.body.appendChild(document.createElement('button'))
  return { el, panel, button }
}

afterEach(() => { document.body.innerHTML = ''; vi.unstubAllGlobals() })

describe('panel placement', () => {
  it('opened from another element: placed at that element, by viewport coordinates', async () => {
    const { el, panel, button } = make([1440, 900], rect(1290, 700, 60, 26))
    button.getBoundingClientRect = () => rect(20, 20, 46, 21)
    el.show(button)
    await frame()
    expect(panel.dataset.placement).toMatch(/^bottom/)
    expect([panel.style.left, panel.style.top]).toEqual(['20px', '49px'])
  })

  it('opened from the trigger with room: left to the stylesheet', async () => {
    const { el, panel } = make([1440, 900], rect(20, 20, 60, 26))
    el.show(el.shadowRoot.querySelector('button.trigger'))
    await frame()
    expect(panel.dataset.placement).toBeUndefined()
    expect(panel.style.left).toBe('')
  })

  it('no room above or below the trigger: on screen, scrollable, beside it', async () => {
    const { el, panel } = make([844, 390], rect(380, 190, 60, 26))
    el.show()
    await frame()
    expect(panel.style.top).toBe('8px')
    expect(panel.style.maxHeight).toBe('374px')
    expect(panel.style.overflow).toBe('auto')
    expect(panel.style.left).toBe('448px')
  })

  it('keeps the same place when positioned again while clamped', async () => {
    const { el, panel, button } = make([844, 390], rect(690, 700, 60, 26))
    button.getBoundingClientRect = () => rect(20, 20, 46, 21)
    el.show(button)
    await frame()
    const at = () => [panel.style.left, panel.style.top, panel.style.maxHeight]
    expect(at()).toEqual(['74px', '8px', '374px'])
    for (let i = 0; i < 3; i++) {
      el.close(); el.show(button)
      await frame()
      expect(at()).toEqual(['74px', '8px', '374px'])
    }
  })

  it('show(another) while open moves the panel there', async () => {
    const { el, panel, button } = make([1440, 900], rect(20, 20, 60, 26))
    button.getBoundingClientRect = () => rect(900, 20, 46, 21)
    el.show()
    await frame()
    expect(panel.dataset.placement).toBeUndefined()
    el.show(button)
    await frame()
    expect([panel.style.left, panel.style.top]).toEqual(['771px', '49px'])
  })

  it('goes back to the stylesheet once there is room (rotating the phone)', async () => {
    const { el, panel } = make([844, 390], rect(20, 20, 60, 26))
    el.show()
    await frame()
    expect(panel.dataset.placement).toBeDefined()
    vi.stubGlobal('innerHeight', 844)
    el.close(); el.show()
    await frame()
    expect(panel.dataset.placement).toBeUndefined()
    expect(panel.style.maxHeight).toBe('')
    expect(panel.style.left).toBe('')
  })
})
