import { describe, it, expect } from 'vitest'
import './setup'
import '../src/index'

// lab/oklab a and b fields show the magnitude with the sign in a <sup>. The
// native step moved that magnitude: ArrowDown stuck at 0 and both arrows ran
// backwards below zero, and a typed minus sign was thrown away
function make(value: string) {
  document.body.innerHTML = `<color-input value="${value}"></color-input>`
  return document.querySelector('color-input') as any
}
const num = (el: any, ch: string) => el.shadowRoot.querySelector(`.controls input[type="number"].ch-${ch}`) as HTMLInputElement
const sign = (el: any, ch: string) => num(el, ch).parentElement!.querySelector('sup')!.textContent
const nextFrame = () => new Promise(r => requestAnimationFrame(() => r(undefined)))
const press = async (input: HTMLInputElement, key: string, mods: KeyboardEventInit = {}) => {
  const ev = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...mods })
  input.dispatchEvent(ev)
  await nextFrame()
  return ev
}
const type = async (input: HTMLInputElement, text: string) => {
  input.value = text
  input.dispatchEvent(new Event('input', { bubbles: true }))
  await nextFrame()
}

describe('lab/oklab a and b number fields keep their sign straight', () => {
  it('ArrowDown from 0 goes negative (lab a)', async () => {
    const el = make('lab(50% 0 0)')
    const a = num(el, 'a')
    const ev = await press(a, 'ArrowDown')
    expect(ev.defaultPrevented).toBe(true)
    expect(el.value).toBe('lab(50% -1 0)')
    await press(a, 'ArrowDown')
    expect(el.value).toBe('lab(50% -2 0)')
    expect(a.value).toBe('2')
    expect(sign(el, 'a')).toBe('−')
  })

  it('ArrowUp moves a negative value toward zero and past it (lab a)', async () => {
    const el = make('lab(50% -1 0)')
    const a = num(el, 'a')
    await press(a, 'ArrowUp')
    expect(el.value).toBe('lab(50% 0 0)')
    await press(a, 'ArrowUp')
    expect(el.value).toBe('lab(50% 1 0)')
    expect(sign(el, 'a')).toBe('+')
  })

  it('ArrowDown on a negative value goes more negative (oklab b)', async () => {
    const el = make('oklab(50% .1 -.1)')
    const b = num(el, 'b')
    await press(b, 'ArrowDown')
    expect(el.value).toBe('oklab(50% .1 -.11)')
    await press(b, 'ArrowUp')
    await press(b, 'ArrowUp')
    expect(el.value).toBe('oklab(50% .1 -.09)')
  })

  it('a typed minus sets the sign', async () => {
    const el = make('lab(50% 20 30)')
    await type(num(el, 'a'), '-20')
    expect(el.value).toBe('lab(50% -20 30)')
    expect(num(el, 'a').value).toBe('20')
    expect(sign(el, 'a')).toBe('−')

    const ok = make('oklab(50% .1 .1)')
    await type(num(ok, 'a'), '-.2')
    expect(ok.value).toBe('oklab(50% -.20 .1)')
  })

  it('an unsigned typed number keeps the shown sign', async () => {
    const el = make('lab(50% -20 30)')
    await type(num(el, 'a'), '15')
    expect(el.value).toBe('lab(50% -15 30)')
  })

  it('clamps at the channel range', async () => {
    const el = make('lab(50% -160 0)')
    await press(num(el, 'a'), 'ArrowDown')
    expect(el.value).toBe('lab(50% -160 0)')
  })

  it('leaves plain arrows native on other channels', async () => {
    const el = make('lab(50% 0 0)')
    const ev = await press(num(el, 'l'), 'ArrowDown')
    expect(ev.defaultPrevented).toBe(false)
  })
  // Typing goes through unfinished text: "-" and "." read as "" until a digit
  // follows. Taking that as 0 rewrote the field and ate the keystroke
  it('types a negative number one key at a time', async () => {
    const el = make('lab(50% 20 30)')
    const a = num(el, 'a')
    for (const text of ['-', '-2', '-20']) await type(a, text)
    expect(el.value).toBe('lab(50% -20 30)')
    expect(sign(el, 'a')).toBe('−')
  })

  it('types an oklab decimal one key at a time', async () => {
    const el = make('oklab(50% .1 .1)')
    const a = num(el, 'a')
    const changes: string[] = []
    el.addEventListener('change', (e: CustomEvent) => changes.push(e.detail.value))
    for (const text of ['.', '.2']) await type(a, text)
    expect(el.value).toBe('oklab(50% .20 .1)')
    expect(changes).not.toContain('oklab(50% 0 .1)')
    for (const text of ['-', '-.', '-.3']) await type(a, text)
    expect(el.value).toBe('oklab(50% -.30 .1)')
  })

  it('an emptied field is not 0, and leaving it puts the value back', async () => {
    const el = make('oklch(50% 40% 120)')
    const l = num(el, 'l')
    await type(l, '')
    expect(el.value).toBe('oklch(50% 40% 120)')
    l.dispatchEvent(new Event('blur'))
    expect(l.value).toBe('50')
  })
})
