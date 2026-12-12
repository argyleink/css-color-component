import { describe, it, expect, vi } from 'vitest'
import './setup'
import '../src/index'

// Escape (a close request) returns focus to where it was before the popover
// opened (HTML's hide-popover steps). Firefox and WebKit do; Chromium left
// focus on <body>, so a keyboard user's next Tab started over at the top of
// the page. These tests close the popover the way Chromium does: Escape
// reaches the panel, focus drops to <body>, then the popover hides
function make() {
  document.body.innerHTML = `<button id="ext">ext</button><color-input value="oklch(70% 40% 250)"></color-input>`
  const el = document.querySelector('color-input') as any
  const $ = (s: string) => el.shadowRoot.querySelector(s) as HTMLElement
  return { el, $, ext: document.getElementById('ext') as HTMLButtonElement }
}
const escape = (target: HTMLElement) => {
  const ev = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true, cancelable: true })
  target.dispatchEvent(ev)
  return ev
}
// What Chromium does after an unhandled Escape
const chromiumClose = (el: any, focused: HTMLElement) => {
  focused.blur()
  el.shadowRoot.querySelector('.panel').hidePopover()
}
const deepActive = () => {
  let a = document.activeElement as Element | null
  while (a?.shadowRoot?.activeElement) a = a.shadowRoot.activeElement
  return a
}

describe('Escape returns focus to where it was before the picker opened', () => {
  it('from the area back to the trigger', () => {
    const { el, $ } = make()
    $('button.trigger').focus()
    el.show($('button.trigger')) // jsdom has no popover CSS, so the trigger click thinks the picker is inline
    const area = $('.area-picker')
    area.focus()
    escape(area)
    chromiumClose(el, area)
    expect(deepActive()).toBe($('button.trigger'))
  })

  it('from a slider back to the trigger', () => {
    const { el, $ } = make()
    $('button.trigger').focus()
    el.show($('button.trigger')) // jsdom has no popover CSS, so the trigger click thinks the picker is inline
    const slider = $('.controls input[type="range"]')
    slider.focus()
    escape(slider)
    chromiumClose(el, slider)
    expect(deepActive()).toBe($('button.trigger'))
  })

  it('back to an outside invoker that opened it with show(anchor)', () => {
    const { el, $, ext } = make()
    ext.focus()
    el.show(ext)
    const area = $('.area-picker')
    area.focus()
    escape(area)
    chromiumClose(el, area)
    expect(document.activeElement).toBe(ext)
  })

  it('light dismiss (no Escape) leaves focus alone', () => {
    const { el, $ } = make()
    $('button.trigger').focus()
    el.show($('button.trigger')) // jsdom has no popover CSS, so the trigger click thinks the picker is inline
    const area = $('.area-picker')
    area.focus()
    chromiumClose(el, area)
    expect(document.activeElement).toBe(document.body)
  })

  it('an Escape the footer field handled (undo) does not count', () => {
    const { el, $ } = make()
    $('button.trigger').focus()
    el.show($('button.trigger')) // jsdom has no popover CSS, so the trigger click thinks the picker is inline
    const info = $('input.info') as HTMLInputElement
    info.focus()
    info.value = 'oklch(70% 40% 2'
    expect(escape(info).defaultPrevented).toBe(true)
    chromiumClose(el, info)
    expect(document.activeElement).toBe(document.body)
  })

  it('never pulls focus back from where the user moved it', () => {
    const { el, $, ext } = make()
    $('button.trigger').focus()
    el.show($('button.trigger')) // jsdom has no popover CSS, so the trigger click thinks the picker is inline
    const area = $('.area-picker')
    area.focus()
    escape(area)
    ext.focus()
    el.shadowRoot.querySelector('.panel').hidePopover()
    expect(document.activeElement).toBe(ext)
  })

  it('an Escape that closed nothing does not turn a later light dismiss into one', () => {
    const { el, $ } = make()
    $('button.trigger').focus()
    el.show($('button.trigger')) // jsdom has no popover CSS, so the trigger click thinks the picker is inline
    const area = $('.area-picker')
    area.focus()
    const now = performance.now()
    escape(area) // say it closed a native select's list instead
    const spy = vi.spyOn(performance, 'now').mockReturnValue(now + 5000)
    chromiumClose(el, area)
    spy.mockRestore()
    expect(document.activeElement).toBe(document.body)
  })
})
