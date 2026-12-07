import { describe, it, expect, vi, afterEach } from 'vitest'
import './setup'
import '../src/index'
import { AreaPicker } from '../src/area-picker'

afterEach(() => { vi.restoreAllMocks() })

function mount(attrs: string) {
  const host = document.createElement('div')
  host.innerHTML = `<color-input value="oklch(0.7 0.15 250)" ${attrs}></color-input>`
  document.body.appendChild(host)
  return host.firstElementChild as HTMLElement
}

describe('contrast-text guide lines (#53)', () => {
  it('draws none by default', () => {
    const spy = vi.spyOn(AreaPicker.prototype, 'setContrastText')
    mount('')
    expect(spy).toHaveBeenLastCalledWith(null, 16, 400)
  })

  it('hands the text luminance, size and weight to the area', () => {
    const spy = vi.spyOn(AreaPicker.prototype, 'setContrastText')
    mount('contrast-text="white" contrast-font-size="24" contrast-font-weight="700"')
    const [y, size, weight] = spy.mock.lastCall!
    expect(y).toBeCloseTo(1, 6)
    expect(size).toBe(24)
    expect(weight).toBe(700)
  })

  it('follows attribute changes after upgrade', () => {
    const spy = vi.spyOn(AreaPicker.prototype, 'setContrastText')
    const el = mount('contrast-text="white"')
    el.setAttribute('contrast-text', 'black')
    expect(spy.mock.lastCall![0]).toBeCloseTo(0, 6)
    el.setAttribute('contrast-font-size', '30')
    expect(spy.mock.lastCall![1]).toBe(30)
    el.removeAttribute('contrast-text')
    expect(spy.mock.lastCall![0]).toBeNull()
  })

  it('ignores an unparseable text color', () => {
    const spy = vi.spyOn(AreaPicker.prototype, 'setContrastText')
    mount('contrast-text="not-a-color"')
    expect(spy.mock.lastCall![0]).toBeNull()
  })
})
