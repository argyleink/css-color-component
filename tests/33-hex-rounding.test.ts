import { describe, it, expect, afterEach } from 'vitest'
import './setup'
import '../src/index'

// CSS Color 4 § 16 serializes an sRGB channel as a byte with ties rounding
// up, so 50% gray is #808080 in every browser. 50 * 2.55 is
// 127.49999999999999 in floating point, which used to round down to #7f7f7f

function mount(value: string) {
  const el = document.createElement('color-input') as any
  el.setAttribute('value', value)
  document.body.appendChild(el)
  return el
}

afterEach(() => { document.body.innerHTML = '' })

describe('hex rounding', () => {
  it('50% gray switches to #808080, as browsers serialize it', () => {
    for (const v of ['hsl(0 0% 50%)', 'rgb(50% 50% 50%)', 'hwb(0 50% 50%)']) {
      const el = mount(v)
      el.colorspace = 'hex'
      expect(el.value).toBe('#808080')
    }
  })

  it('a 90% channel is 229.5 → 230 (e6), with alpha', () => {
    const el = mount('rgb(90% 10% 50% / 50%)')
    el.colorspace = 'hex'
    expect(el.value).toBe('#e61a8080')
  })
})
