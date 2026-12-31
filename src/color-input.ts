import { signal, computed, effect, batch, Signal } from '@preact/signals-core'
import { parse, serialize, to, toGamut } from 'colorjs.io/fn'
import {
  contrastColor,
  contrastRatios,
  compositeOver,
  COLOR_SPACES,
  colorCoords,
  type ColorCoords,
  detectGamut,
  getColorJSSpaceID,
  isRGBLike,
  parseCSSColor,
  reverseColorJSSpaceID,
  type Theme,
  type ColorSpace,
  isSameColorSpace,
} from './color'
import { AreaPicker } from './area-picker'
import { formatChannel } from './utils/channel-formatting'
import { expandHex, gencolor, parseIntoChannels, preprocessColorInput, displayChannels, type ChannelRecord } from './utils/color-conversion'
import {
  computeCandidates,
  findFirstFitOrMaxArea,
  getSafeAreaInsets,
  getScrollParents,
  getViewportClampRect,
  GUTTER,
  type Placement,
  type Rect,
  type Size
} from './utils/positioning'
import { createTemplate } from './utils/template'
// @ts-ignore
import styles from './styles/index.css?inline'

export type { Theme, ColorSpace, ColorCoords }
export interface ChangeDetail {
  value: string
  colorspace: ColorSpace
  gamut: string
  /** The value's channels as numbers in `colorspace` (srgb for hex; see getCoords()) */
  coords: [number, number, number]
  alpha: number
}

const supportsAnchor = CSS.supports?.('anchor-name: --a') ?? false
// The panel's distance from the trigger in index.css (margin-block-end)
const CSS_ANCHOR_GAP = 12

const DEFAULT_VALUE = 'oklch(75% 75% 180)'
const DEFAULT_SPACE: ColorSpace = 'oklch'

// The focused element itself, inside any shadow roots
function deepActiveElement(): Element | null {
  let el = document.activeElement
  while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement
  return el
}
// How long the color must hold still before it's announced to screen readers
const ANNOUNCE_DELAY = 600
const asColorSpace = (value: string | null): ColorSpace | null =>
  COLOR_SPACES.includes(value as ColorSpace) ? value as ColorSpace : null
// A colorspace from outside (attribute, property): case-insensitive, and the
// select's own "rgb" label means srgb. Anything else is not a space
const toColorSpace = (value: unknown): ColorSpace | null => {
  if (typeof value !== 'string') return null
  const v = value.trim().toLowerCase()
  return asColorSpace(v === 'rgb' ? 'srgb' : v)
}
// The `colorspaces` attribute: a space- or comma-separated list, same
// spellings as `colorspace`. Unknown names and repeats drop out; a list with
// nothing usable left means every space, as if the attribute weren't set
const parseSpaceList = (value: string | null): ColorSpace[] | null => {
  if (!value) return null
  const list = [...new Set(value.split(/[\s,]+/).map(toColorSpace).filter((s): s is ColorSpace => !!s))]
  return list.length ? list : null
}
// The default menu: every space, grouped by the gamut it can reach
const SPACE_GROUPS: [string, ColorSpace[]][] = [
  ['Standard', ['hex', 'srgb', 'srgb-linear', 'hsl', 'hwb']],
  ['HDR', ['display-p3', 'a98-rgb']],
  ['Ultra HDR', ['lab', 'lch', 'oklch', 'oklab', 'rec2020', 'prophoto', 'xyz', 'xyz-d50', 'xyz-d65']],
]
// What the menu shows for a space: srgb reads as the CSS function, rgb()
const spaceOption = (space: ColorSpace) => `<option value="${space}">${space === 'srgb' ? 'rgb' : space}</option>`

// A wrapping <label> also holds the control itself (and maybe others), so
// collect only its own text, skipping control subtrees and hidden content
const LABEL_SKIP = 'color-input, input, select, textarea, button, datalist, output, [hidden], [aria-hidden="true"], script, style'

const labelText = (label: HTMLElement) => {
  const walker = document.createTreeWalker(label, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => n instanceof Element && n.matches(LABEL_SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
  })
  let text = ''
  while (walker.nextNode()) if (walker.currentNode.nodeType === Node.TEXT_NODE) text += walker.currentNode.nodeValue
  return text
}

// Create shared stylesheet for all component instances
const sheet = new CSSStyleSheet()
// Only call replaceSync if it exists (not available in jsdom)
if (typeof sheet.replaceSync === 'function') {
  sheet.replaceSync(styles)
}

export class ColorInput extends HTMLElement {
  static get observedAttributes() { return ['value', 'colorspace', 'theme', 'no-alpha', 'no-gamut-boundaries', 'no-hex-shorten', 'initial-colorspace', 'colorspaces', 'aria-label'] }

  // Form-associated custom element (HTML § 4.13.7): takes part in <form>
  // submission, FormData, reset, disabled <fieldset>s, and <label for>.
  static formAssociated = true

  // ──────────────────────────────────────────────────────────────────────────────
  // State: Reactive signals (Preact Signals Core)
  // ──────────────────────────────────────────────────────────────────────────────
  #value = signal<string>(DEFAULT_VALUE)
  // The value a run of space switches started from. Only reused while the
  // value is still the one the last switch produced (`shown`); any edit makes
  // it stale
  #switchOrigin: { value: string; space: ColorSpace; shown: string } | null = null
  #space = signal<ColorSpace>(DEFAULT_SPACE)
  #theme = signal<Theme>('auto')
  #open = signal(false)
  #anchor: Signal<HTMLElement | null> = signal(null)
  #error = signal<string | null>(null)
  #noAlpha = signal(false)
  // Hex the picker writes stays 6/8 digits (#ffffff, never #fff)
  #noHexShorten = signal(false)
  #showGamutBoundaries = signal(true)

  // The opaque surface the preview paints the color on (the panel's Canvas).
  // Translucent colors are composited over it before picking text contrast
  #backdrop = signal<string>('white')
  #contrast = computed(() => contrastColor(this.#value.value, this.#backdrop.value))
  #schemeQuery: MediaQueryList | null = null
  #onSchemeChange = () => this.#resolveBackdrop()
  #gamut = computed(() => detectGamut(this.#value.value))

  #previewEffectCleanup: ReturnType<typeof effect> | null = null
  #colorSchemeEffectCleanup: ReturnType<typeof effect> | null = null
  #errorEffectCleanup: ReturnType<typeof effect> | null = null
  #controlsEffectCleanup: ReturnType<typeof effect> | null = null
  #controlsUpdate: ((ch: ChannelRecord) => void) | null = null
  #cancelPendingApply: (() => void) | null = null
  #areaPickerEffectCleanup: ReturnType<typeof effect> | null = null
  #formValueEffectCleanup: ReturnType<typeof effect> | null = null
  #areaPickerGamutBoundariesEffectCleanup: ReturnType<typeof effect> | null = null
  #areaPicker?: AreaPicker
  #programmaticUpdate = false

  // Infer the working colorspace from a color string. Hex and functional
  // notations express a format preference; named colors (`rebeccapurple`)
  // don't, so they default to oklch rather than srgb.
  // Pass `keep` (the current space) for incoming values: a string that names
  // the same space under another alias (`color(xyz …)` parses as xyz-d65)
  // stays in the current space, so echoing the component's own value back
  // never re-renders the controls mid-drag
  #detectSpace(value: string, parsedSpaceId: string, keep?: ColorSpace): ColorSpace {
    const detected = this.#detectFormat(value, parsedSpaceId)
    return keep && isSameColorSpace(detected, keep) ? keep : detected
  }

  #detectFormat(value: string, parsedSpaceId: string): ColorSpace {
    const v = value.trim()
    if (v.startsWith('#')) return 'hex'
    if (/^[a-z]+$/i.test(v)) return DEFAULT_SPACE
    const sid = reverseColorJSSpaceID(parsedSpaceId)
    // colorjs parses spaces we don't offer as an editing space (e.g. okhsv);
    // they have no controls to render, so fall back rather than blank the panel
    return asColorSpace(sid === 'rgb' ? 'srgb' : sid) ?? DEFAULT_SPACE
  }

  // The spaces the menu offers (the `colorspaces` attribute), or null for all.
  // Read from the attribute every time, so it applies during upgrade no
  // matter which attribute the parser hands over first
  #spaceList(): ColorSpace[] | null { return parseSpaceList(this.getAttribute('colorspaces')) }
  #isOffered(space: ColorSpace): boolean {
    const list = this.#spaceList()
    return !list || list.includes(space)
  }

  // `value` converted to `space` at display precision, as a space switch does
  #convertTo(value: string, space: ColorSpace): string {
    const converted = toGamut(to(parseCSSColor(value), getColorJSSpaceID(space === 'hex' ? 'srgb' : space)))
    const out = gencolor(space, displayChannels(space, serialize(converted, { precision: 12 })).ch)
    return space === 'hex' ? this.#hexOut(out) : out
  }

  // A color that arrives in a space the menu doesn't offer is edited in the
  // first space the list names. The original string is kept as the switch
  // origin, so picking its space again later (if it becomes offered) or
  // switching back and forth stays lossless
  #fitToOffered(value: string, space: ColorSpace, target?: ColorSpace): { value: string; space: ColorSpace } {
    const list = this.#spaceList()
    if (!list || list.includes(space)) return { value, space }
    target ??= list[0]
    const shown = this.#convertTo(value, target)
    this.#switchOrigin = { value, space, shown }
    return { value: shown, space: target }
  }

  // `colorspace` as set before the first connect. Markup and frameworks hand
  // over attributes and properties in any order, so a `value` that comes after
  // it must not win; connectedCallback applies it once everything has arrived
  #authoredSpace: ColorSpace | null = null
  // Whether the editing space was chosen (the menu, a typed color, the
  // `colorspace` attribute or property), which ends `initial-colorspace`
  #spacePicked = false
  #pickSpace(space: ColorSpace) {
    this.#spacePicked = space !== this.initialColorspace
    if (!this.#spaceSelect) this.#authoredSpace = space
  }

  // The space `initial-colorspace` asks for, if the menu offers it
  #initialSpace(): ColorSpace | null {
    const space = toColorSpace(this.getAttribute('initial-colorspace'))
    return space && this.#isOffered(space) ? space : null
  }

  // Where a color set from code opens: in `initial-colorspace` until someone
  // picks another space, with its string kept as written; otherwise in the
  // space its notation names. Throws when it isn't a color
  #placeColor(value: string): { value: string; space: ColorSpace } {
    const space = this.#detectSpace(value, parse(value).spaceId, this.#space.value)
    const initial = this.#spacePicked ? null : this.#initialSpace()
    const fitted = this.#fitToOffered(value, space, initial ?? undefined)
    return { value: fitted.value, space: initial ?? fitted.space }
  }

  get value() { return this.#value.value }
  set value(v: string) {
    if (typeof v !== 'string' || !v) return
    try {
      const prevSpace = this.#space.value
      const fitted = this.#placeColor(v)
      const nextSpace = fitted.space
      // Echoing the current value back (a framework binding `change` to
      // `value`) is a no-op: no re-render, and no change event to echo again
      if (fitted.value === this.#value.value && nextSpace === prevSpace) return
      this.#space.value = nextSpace
      this.#value.value = fitted.value
      this.#programmaticUpdate = true
      this.setAttribute('value', fitted.value)
      this.setAttribute('colorspace', this.#space.value)
      this.#programmaticUpdate = false
      this.#syncPanel(this.#space.value !== prevSpace)
      this.#emitChange()
    } catch { }
  }

  get colorspace() { return this.#space.value }
  set colorspace(s: ColorSpace | string) { this.#setSpace(s) }
  #setSpace(s: ColorSpace | string, { edited = false, picked = true } = {}) {
    // An unknown space has no controls to render; ignore it like a bad value
    const next = s ? toColorSpace(s) : (this.#spaceList()?.[0] ?? DEFAULT_SPACE)
    // ...and so is a space the `colorspaces` list leaves out of the menu
    if (!next || !this.#isOffered(next)) return
    const prevSpace = this.#space.value
    // Before the first connect even the default space counts as asked for
    if (picked && s && (next !== prevSpace || !this.#spaceSelect)) this.#pickSpace(next)
    // Same space: nothing to convert, re-render or announce (a framework
    // binding `change` to `colorspace` must not recurse or rebuild mid-drag)
    if (next === prevSpace) return
    this.#space.value = next
    this.#programmaticUpdate = true
    this.setAttribute('colorspace', next)
    try {
      // A space switch rounds to display precision (whole percents/degrees).
      // Convert from the last value the user actually set, not the rounded
      // one, so switching back and forth never drifts: #3b82f6 → oklch → hex
      // is #3b82f6 again, and returning to the original space restores the
      // original string
      const prev = this.#value.value
      const origin = this.#switchOrigin?.shown === prev ? this.#switchOrigin : { value: prev, space: prevSpace }
      let newValue = next === origin.space ? origin.value : this.#convertTo(origin.value, next)
      if (next === 'hex') {
        newValue = this.#hexOut(newValue)
      }
      this.#switchOrigin = { value: origin.value, space: origin.space, shown: newValue }
      this.#value.value = newValue
      this.setAttribute('value', newValue)
      this.#emitChange(edited)
    } catch { }
    this.#programmaticUpdate = false
    // The space select, sliders and number fields follow, as for el.value
    this.#syncPanel(true)
  }

  get theme() { return this.#theme.value }
  set theme(t: Theme | string) {
    const next: Theme = (t === 'light' || t === 'dark') ? t : 'auto'
    this.#theme.value = next
    if (next === 'auto') this.removeAttribute('theme')
    else this.setAttribute('theme', next)
  }

  get noAlpha() { return this.#noAlpha.value }
  set noAlpha(v: boolean) {
    this.#noAlpha.value = !!v
    if (v) this.setAttribute('no-alpha', '')
    else this.removeAttribute('no-alpha')
  }

  get noHexShorten() { return this.#noHexShorten.value }
  set noHexShorten(v: boolean) {
    this.#noHexShorten.value = !!v
    if (v) this.setAttribute('no-hex-shorten', '')
    else this.removeAttribute('no-hex-shorten')
  }

  // #rgb / #rgba → #rrggbb / #rrggbbaa when `no-hex-shorten` is set; any
  // other string passes through untouched
  #hexOut(color: string): string {
    return this.#noHexShorten.value && /^#(?:[0-9a-f]{3}){1,2}$|^#[0-9a-f]{4}$/i.test(color) ? expandHex(color) : color
  }

  get showGamutBoundaries() { return this.#showGamutBoundaries.value }
  set showGamutBoundaries(v: boolean) {
    this.#showGamutBoundaries.value = !!v
    if (v) this.removeAttribute('no-gamut-boundaries')
    else this.setAttribute('no-gamut-boundaries', '')
  }

  get gamut() { return this.#gamut.value }
  get contrastColor() { return this.#contrast.value }

  /**
   * The current color's channels as numbers, in the editing space or any
   * supported space: `getCoords('srgb').coords.map(c => c * 255)` is 8-bit RGB.
   * Throws a RangeError for a space the picker doesn't support.
   */
  getCoords(space: ColorSpace | (string & {}) = this.#space.value): ColorCoords {
    // Same spelling rules as the colorspace attribute/property: "SRGB" and the
    // select's "rgb" label both mean srgb
    const target = toColorSpace(space)
    if (!target) throw new RangeError(`Unsupported color space: ${space}`)
    return colorCoords(this.#value.value, target)
  }
  /**
   * The space colors open in, whatever format they're written in, until
   * another one is picked. Reflects `initial-colorspace`; null when unset.
   */
  get initialColorspace() { return toColorSpace(this.getAttribute('initial-colorspace')) }
  set initialColorspace(s: ColorSpace | string | null) {
    const next = toColorSpace(s)
    if (next) this.setAttribute('initial-colorspace', next)
    else this.removeAttribute('initial-colorspace')
  }

  /**
   * The spaces the colorspace menu offers, in menu order (every supported
   * space when the `colorspaces` attribute is unset). Set an array or a
   * space/comma-separated string; null or an empty list restores them all.
   */
  get colorspaces(): ColorSpace[] { return this.#spaceList() ?? [...COLOR_SPACES] }
  set colorspaces(v: readonly string[] | string | null) {
    const list = parseSpaceList(Array.isArray(v) ? v.join(' ') : typeof v === 'string' ? v : null)
    if (list) this.setAttribute('colorspaces', list.join(' '))
    else this.removeAttribute('colorspaces')
  }

  // ──────────────────────────────────────────────────────────────────────────────
  // Form-associated API, mirroring <input>
  // ──────────────────────────────────────────────────────────────────────────────
  #internals: ElementInternals | null = null
  // What a form reset restores: the color (and editing space) the element was
  // first connected with. The `value` attribute can't serve as the default the
  // way it does for <input>, because the component reflects every edit into it.
  // `picked`: whether it was a chosen space, or one `initial-colorspace` decides
  #defaultState: { value: string; space: ColorSpace; picked?: boolean } | null = null
  #disabled = false
  #pendingRestore: string | null = null

  get form() { return this.#internals?.form ?? null }
  get labels(): NodeListOf<HTMLLabelElement> {
    return (this.#internals?.labels as NodeListOf<HTMLLabelElement> | undefined)
      ?? document.querySelectorAll<HTMLLabelElement>(':not(*)')
  }
  get name() { return this.getAttribute('name') ?? '' }
  set name(v: string) { this.setAttribute('name', v) }
  get disabled() { return this.hasAttribute('disabled') }
  set disabled(v: boolean) { this.toggleAttribute('disabled', !!v) }
  get defaultValue() { return this.#defaultState?.value ?? this.getAttribute('value') ?? DEFAULT_VALUE }
  set defaultValue(v: string) {
    if (typeof v !== 'string' || !v) return
    try {
      this.#defaultState = { value: v, space: this.#detectSpace(v, parse(v).spaceId), picked: this.#defaultState?.picked }
    } catch { }
  }
  get validity() { return this.#internals?.validity }
  get validationMessage() { return this.#internals?.validationMessage ?? '' }
  get willValidate() { return this.#internals?.willValidate ?? false }
  checkValidity() { return this.#internals?.checkValidity?.() ?? true }
  reportValidity() { return this.#internals?.reportValidity?.() ?? true }

  // Called by the browser when `disabled` toggles on this element or on an
  // ancestor <fieldset>. Disabled controls are left out of form submission.
  formDisabledCallback(disabled: boolean) {
    this.#disabled = disabled
    const trigger = this.#root.querySelector<HTMLButtonElement>('button.trigger')
    const text = this.#root.querySelector<HTMLInputElement>('.text-input')
    const panel = this.#root.querySelector<HTMLElement>('.panel')
    if (trigger) trigger.disabled = disabled
    if (text) text.disabled = disabled
    // An inline picker's panel is always visible; inert takes its sliders,
    // area picker and buttons out of the tab order and pointer handling
    if (panel) panel.inert = disabled
    if (disabled) this.close()
  }

  formResetCallback() {
    const start = this.#defaultState
    if (!start) return
    this.#spacePicked = !!start.picked
    const space = (!start.picked && this.#initialSpace()) || start.space
    if (start.value === this.#value.value && space === this.#space.value) return
    this.#restoreColor(start.value, space)
  }

  // Session history (back/forward, reload) and autofill hand back either the
  // state recorded by setFormValue() or a bare color string
  formStateRestoreCallback(state: unknown) {
    if (typeof state !== 'string') return
    // Chromium restores before the first connectedCallback; hold the state
    // until the authored color has been captured as the reset target
    if (!this.#defaultState) {
      this.#pendingRestore = state
      return
    }
    let value = state
    let space: ColorSpace | null = null
    try {
      const saved = JSON.parse(state)
      if (saved && typeof saved.value === 'string') {
        value = saved.value
        space = asColorSpace(saved.colorspace)
      }
    } catch { }
    try {
      if (space) {
        parse(value)
        // A saved space other than the initial one was picked before leaving
        if (this.#initialSpace()) this.#pickSpace(space)
      } else ({ value, space } = this.#placeColor(value))
    } catch { return }
    // Like native controls, a UA-initiated restore fires no change event
    this.#restoreColor(value, space, { silent: true })
  }

  #syncFormValue() {
    const value = this.#value.value
    try {
      this.#internals?.setFormValue?.(value, JSON.stringify({ value, colorspace: this.#space.value }))
    } catch { }
  }

  // The focusable parts live in shadow DOM, so a <label> naming the host
  // doesn't reach them; carry its text (or the host's aria-label) inward
  #labelObserver: MutationObserver | null = null
  #observedLabels: HTMLLabelElement[] = []
  #syncAccessibleName() {
    if (!this.isConnected) return
    const trigger = this.#root.querySelector<HTMLButtonElement>('button.trigger')
    const text = this.#root.querySelector<HTMLInputElement>('.text-input')
    const labels = Array.from(this.labels)
    // Follow edits to the label text; only re-observe when the set changes
    const sameLabels = labels.length === this.#observedLabels.length
      && labels.every((l, i) => l === this.#observedLabels[i])
    if (!sameLabels && typeof MutationObserver !== 'undefined') {
      this.#labelObserver?.disconnect()
      this.#labelObserver ??= new MutationObserver(() => this.#syncAccessibleName())
      labels.forEach((l) => this.#labelObserver!.observe(l, { childList: true, characterData: true, subtree: true }))
      this.#observedLabels = labels
    }
    const fromLabels = labels
      .map((label) => labelText(label).replace(/\s+/g, ' ').trim())
      .filter(Boolean)
      .join(' ')
    const name = this.getAttribute('aria-label')?.trim() || fromLabels
    const set = (el: Element | null, label: string) => {
      if (el && el.getAttribute('aria-label') !== label) el.setAttribute('aria-label', label)
    }
    set(trigger, name ? `${name}, open color picker` : 'Open color picker')
    set(text, name || 'Color value')
  }

  #isInlinePickerVisible() {
    return this.#panel ? getComputedStyle(this.#panel).display !== 'none' : false
  }

  show(anchor?: HTMLElement | null) {
    if (this.#disabled) return
    if (anchor) this.#anchor.value = anchor
    this.#panel?.showPopover?.();
    this.#startReposition()
  }
  close() { this.#panel?.hidePopover?.(); this.#stopReposition() }
  showPicker() { this.show() }

  setAnchor(el: HTMLElement | null) { this.#anchor.value = el }
  set setColor(v: string) { this.value = v }
  set setAnchorElement(el: HTMLElement | null) { this.setAnchor(el) }

  // ──────────────────────────────────────────────────────────────────────────────
  // DOM references
  // ──────────────────────────────────────────────────────────────────────────────
  #root: ShadowRoot
  #panel?: HTMLElement & { showPopover?: () => void; hidePopover?: () => void }
  #controls?: HTMLElement
  #spaceSelect?: HTMLSelectElement
  #infoInput?: HTMLInputElement
  // Widest text each value token has had during the live drag, or null when
  // no drag is live. See #heldDisplay()
  #heldSlots: number[] | null = null
  #chip?: HTMLElement
  #internalTrigger?: HTMLButtonElement
  #textInput?: HTMLInputElement
  #errorMessage?: HTMLElement
  #lastInvoker: HTMLElement | null = null
  // Where focus was when the popover opened, and whether Escape is closing
  // it: Escape returns focus there (see the panel's toggle listener)
  #focusBeforeOpen: Element | null = null
  #escapeAt = -Infinity
  // While an editable color-string field has focus, reactive effects must not
  // rewrite its text out from under the user's caret (re-sync happens on blur)
  #editingField: HTMLInputElement | null = null
  // The color as it stood when the footer field took focus, so Escape can undo
  // the whole edit — commits are live, so the text alone isn't enough to revert
  #editStart: { value: string; space: ColorSpace; picked: boolean } | null = null
  #valueLiveRegion?: HTMLElement
  #announceTimeout: number | null = null
  // Suppresses the announcement of the value the component loads with
  #announceReady = false

  constructor() {
    super()
    this.#root = this.attachShadow({ mode: 'open' })

    // Adopt shared stylesheet if supported, otherwise inject inline styles
    if ('adoptedStyleSheets' in this.#root && typeof sheet.replaceSync === 'function') {
      this.#root.adoptedStyleSheets = [sheet]
    } else {
      // Fallback for environments without adoptedStyleSheets support (e.g., jsdom)
      const styleEl = document.createElement('style')
      styleEl.textContent = styles
      this.#root.appendChild(styleEl)
    }

    // Add template content
    const template = createTemplate()
    this.#root.appendChild(template.content.cloneNode(true))

    try {
      this.#internals = this.attachInternals()
    } catch { }

    // Activating an associated <label> clicks the host itself (clicks inside
    // the shadow root keep their inner node as the original target, so they
    // never match). Behave like <input type="color">: open the picker.
    this.addEventListener('click', (ev) => {
      if (ev.composedPath()[0] !== this || this.#disabled) return
      if (this.#isInlinePickerVisible()) {
        this.focus()
        return
      }
      this.#internalTrigger?.focus({ preventScroll: true })
      this.show(this.#internalTrigger)
    })
    this.addEventListener('focusin', () => this.#syncAccessibleName())
  }

  // Delegate focus to the text input (replaces delegatesFocus behavior
  // without the sticky side-effect of auto-focusing on every click)
  focus(options?: FocusOptions) {
    (this.#textInput ?? this.#internalTrigger)?.focus(options)
  }

  // Listeners added on connect: aborted on disconnect, so a moved element
  // (appendChild elsewhere) doesn't stack a second copy of each one
  #connection: AbortController | null = null

  connectedCallback() {
    this.#connection?.abort()
    this.#connection = new AbortController()
    const signal = this.#connection.signal
    this.#upgradeProperty('initialColorspace')
    this.#upgradeProperty('colorspace')
    this.#upgradeProperty('value')
    this.#upgradeProperty('name')
    this.#upgradeProperty('disabled')
    this.#upgradeProperty('defaultValue')
    const btn = this.#root.querySelector<HTMLButtonElement>('button.trigger')
    this.#internalTrigger = btn ?? undefined
    this.#panel = this.#root.querySelector('.panel') as any
    this.#controls = this.#root.querySelector('.controls') as HTMLElement
    this.#spaceSelect = this.#root.querySelector('.space') as HTMLSelectElement
    this.#infoInput = this.#root.querySelector('input.info') as HTMLInputElement
    this.#valueLiveRegion = this.#root.querySelector('.value-live-region') as HTMLElement
    this.#chip = this.#root.querySelector('.chip') as HTMLElement
    this.#textInput = this.#root.querySelector('.text-input') as HTMLInputElement
    this.#errorMessage = this.#root.querySelector('.error-message') as HTMLElement

    // Initialize AreaPicker only when visible
    const areaPickerEl = this.#root.querySelector<HTMLElement>('.area-picker')
    if (areaPickerEl && getComputedStyle(areaPickerEl).display !== 'none') {
      this.#areaPicker = new AreaPicker(areaPickerEl, (picked, isDragging) => {
        const color = this.#hexOut(picked)
        const edited = color !== this.#value.value
        this.#value.value = color
        this.#programmaticUpdate = true
        this.setAttribute('value', color)
        this.#programmaticUpdate = false
        this.#emitChange(edited)
        this.#updateControls()
      })

      // Sync area picker when color changes
      this.#areaPickerEffectCleanup = effect(() => {
        const v = this.#value.value
        const space = this.#space.value
        this.#areaPicker?.setValue(v, space)
      })
      this.#areaPickerGamutBoundariesEffectCleanup = effect(() => {
        this.#areaPicker?.setShowGamutBoundaries(this.#showGamutBoundaries.value)
      })
    }

    // Eye dropper (pick color from screen)
    const eyedropperBtn = this.#root.querySelector<HTMLButtonElement>('button.eyedropper-btn')
    if (eyedropperBtn) {
      if ('EyeDropper' in window) {
        eyedropperBtn.addEventListener('click', async () => {
          try {
            const eyeDropper = new (window as any).EyeDropper()
            const result = await eyeDropper.open()
            if (result && result.sRGBHex) {
              // Into the current space at display precision, as a space switch
              // does. The editing space names its colorjs id there (display-p3
              // is "p3", a98-rgb is "a98rgb"); passing the CSS name threw and
              // the pick was silently dropped
              const color = this.#convertTo(result.sRGBHex, this.#space.value)
              this.#cancelPendingApply?.()
              const edited = color !== this.#value.value
              this.#value.value = color
              this.#programmaticUpdate = true
              this.setAttribute('value', color)
              this.#programmaticUpdate = false
              this.#emitChange(edited)
              this.#renderControls()
            }
          } catch {
            // User cancelled or error occurred
          }
        }, { signal })
      } else {
        eyedropperBtn.hidden = true
      }
    }

    // Copy to clipboard
    const copyBtn = this.#root.querySelector<HTMLButtonElement>('button.copy-btn')
    const copyMessage = this.#root.querySelector<HTMLElement>('.copy-message')
    const copyMessageLiveRegion = this.#root.querySelector<HTMLElement>('.copy-message-live-region')
    if (copyBtn && copyMessage && copyMessageLiveRegion) {
      let copyTimeout: number | null = null
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(this.#value.value)
          copyMessage.classList.add('show')
          copyMessageLiveRegion.innerText = copyMessage.innerText
          if (copyTimeout !== null) clearTimeout(copyTimeout)
          copyTimeout = window.setTimeout(() => {
            copyMessage.classList.remove('show')
            copyMessageLiveRegion.innerText = ""
            copyTimeout = null
          }, 3000)
        } catch { }
      }, { signal })
    }

    // Init space options
    this.#renderSpaceOptions()

    if (btn) btn.addEventListener('click', () => {
      if (this.#isInlinePickerVisible()) return
      this.show(btn)
    }, { signal })

    // Text input validation
    if (this.#textInput) {
      this.#textInput.value = this.#value.value

      this.#textInput.addEventListener('focus', () => { this.#editingField = this.#textInput! }, { signal })
      this.#textInput.addEventListener('blur', () => {
        this.#editingField = null
        // Revert any uncommitted (invalid or unnormalized) text
        this.#textInput!.value = this.#value.value
        this.#error.value = null
      }, { signal })
      this.#textInput.addEventListener('input', () => {
        const ok = this.#validateAndSetColor(this.#textInput!.value)
        this.#error.value = ok ? null : 'Invalid color format'
      }, { signal })
    }

    // Hold the footer value's layout while the area or a slider is dragged
    // (#60): digit counts change mid-drag (5% -> 12%, 0 -> -.15), which shifted
    // every token after them. The plain value comes back on release.
    this.#panel?.addEventListener('pointerdown', (ev: PointerEvent) => {
      const t = ev.target as Element | null
      if (!t?.closest?.('.area-picker, input[type="range"]')) return
      this.#heldSlots = []
      const release = () => {
        window.removeEventListener('pointerup', release, true)
        window.removeEventListener('pointercancel', release, true)
        this.#heldSlots = null
        if (this.#infoInput && this.#editingField !== this.#infoInput) this.#infoInput.value = this.#value.value
      }
      window.addEventListener('pointerup', release, { capture: true, signal })
      window.addEventListener('pointercancel', release, { capture: true, signal })
    }, { signal })

    // Editable color string in the panel footer: paste/type any CSS color
    if (this.#infoInput) {
      this.#infoInput.value = this.#value.value
      const setInvalid = (invalid: boolean) => this.#infoInput!.setAttribute('aria-invalid', String(invalid))

      // First click selects the whole value (one-click paste target and copy
      // source); once focused, further clicks place the caret normally.
      // Safari collapses the focus-handler selection on the click's mouseup
      // clearing the text selection, so suppress that first mouseup event.
      let focusingClick = false
      let downX = 0
      let downY = 0
      this.#infoInput.addEventListener('pointerdown', (ev: PointerEvent) => {
        focusingClick = this.#editingField !== this.#infoInput
        downX = ev.clientX
        downY = ev.clientY
      }, { signal })
      this.#infoInput.addEventListener('mouseup', (ev) => {
        // Only a stationary click; a drag means the user selected a range by
        // hand, and suppressing that mouseup would snap it back to select-all
        const dragged = Math.abs(ev.clientX - downX) > 3 || Math.abs(ev.clientY - downY) > 3
        if (focusingClick && !dragged) ev.preventDefault()
        focusingClick = false
      }, { signal })
      this.#infoInput.addEventListener('focus', () => {
        this.#editingField = this.#infoInput!
        this.#editStart = { value: this.#value.value, space: this.#space.value, picked: this.#spacePicked }
        this.#infoInput!.select()
      }, { signal })
      this.#infoInput.addEventListener('blur', () => {
        this.#editingField = null
        this.#editStart = null
        this.#infoInput!.value = this.#value.value
        setInvalid(false)
      }, { signal })
      this.#infoInput.addEventListener('input', () => {
        setInvalid(!this.#validateAndSetColor(this.#infoInput!.value))
      }, { signal })
      this.#infoInput.addEventListener('keydown', (ev: KeyboardEvent) => {
        const info = this.#infoInput!
        if (ev.key === 'Enter') {
          ev.preventDefault()
          info.blur()
        } else if (ev.key === 'Escape') {
          // First Escape abandons the edit — including any color already
          // committed live — and keeps the popover open; with nothing left to
          // undo, Escape falls through and closes it
          const start = this.#editStart
          const colorChanged = !!start && (this.#value.value !== start.value || this.#space.value !== start.space)
          const textDirty = info.value !== (start ? start.value : this.#value.value)
          if (!colorChanged && !textDirty) return
          ev.preventDefault()
          ev.stopPropagation()
          if (colorChanged) {
            this.#spacePicked = start!.picked
            this.#restoreColor(start!.value, start!.space, { edited: true })
          }
          info.value = this.#value.value
          setInvalid(false)
          info.select()
        }
      }, { signal })
    }

    // The panel's own sliders and fields fire native `input` events, which are
    // composed: they reached the page as if the host had fired them, before
    // `value` was updated (sliders apply on the next frame) or for text that
    // isn't a color. Keep them in here; #emitChange() fires the host's own
    this.#root.addEventListener('input', (ev) => ev.stopPropagation(), { signal })

    // Command API handler
    this.addEventListener('command', (ev: Event) => {
      const command = (ev as any).command as string | undefined
      if (!command) return
      const possibleInvoker = (ev as any).source || (ev as any).invoker || (document.activeElement instanceof HTMLElement ? document.activeElement : null)
      if (possibleInvoker) { this.#lastInvoker = possibleInvoker; this.setAnchor(possibleInvoker) }
      if (command === 'show-popover' || command === 'show') this.show(this.#lastInvoker)
      else if (command === 'hide-popover' || command === 'close') this.close()
      else if (command === 'toggle-popover' || command === 'toggle') {
        if (this.#open.value) this.close(); else this.show(this.#lastInvoker)
      }
    }, { signal })

    // An Escape nothing inside handled (the footer field's undo cancels its
    // own) closes the popover a moment later. Timestamped, not a flag: an
    // Escape that closed something else (a native select's list) must not
    // turn a later light dismiss into an Escape close
    this.#panel?.addEventListener('keydown', (ev: KeyboardEvent) => {
      this.#escapeAt = ev.key === 'Escape' && !ev.defaultPrevented ? performance.now() : -Infinity
    }, { signal })

    // Where focus is as the popover opens (toggle fires a task later, after
    // show(anchor) callers may already have focused something inside)
    this.#panel?.addEventListener('beforetoggle', (ev: Event) => {
      if ((ev as ToggleEvent).newState === 'open') this.#focusBeforeOpen = deepActiveElement()
    }, { signal })

    this.#panel?.addEventListener('toggle', () => {
      const el = this.#panel as HTMLElement
      let isOpen = !el.hasAttribute('hidden')
      try {
        isOpen = el.matches(':popover-open') ?? false
      } catch { }
      this.#open.value = isOpen
      const escaped = performance.now() - this.#escapeAt < 500
      this.#escapeAt = -Infinity
      if (isOpen) {
        // Recorded at beforetoggle (show time); this is the fallback
        this.#focusBeforeOpen ??= deepActiveElement()
      } else if (escaped) {
        // Escape (a close request) returns focus to where it was before the
        // popover opened, per HTML's hide-popover steps. Firefox and WebKit
        // do; Chromium left it on <body>, so the next Tab started over at the
        // top of the page. Only when focus is still in the closed panel
        // (Chromium blurs it a moment later) or already dropped: never pull
        // it from somewhere the user moved it
        const before = this.#focusBeforeOpen
        const active = document.activeElement
        const inner = this.#root.activeElement
        const dropped = !active || active === document.body
          || (active === this && (!inner || el.contains(inner)))
        if (dropped && before instanceof HTMLElement && before !== document.body && before.isConnected) {
          before.focus({ preventScroll: true })
        }
      }
      if (!isOpen) this.#focusBeforeOpen = null
      if (isOpen) {
        // ::part(panel) or an inherited color-scheme may have changed the surface
        this.#resolveBackdrop()
        this.#startReposition()
      } else {
        this.#stopReposition()
      }
      this.dispatchEvent(new CustomEvent(isOpen ? 'open' : 'close', { bubbles: true }))
    }, { signal })

    this.#spaceSelect.addEventListener('change', () => {
      // #setSpace re-renders controls itself
      this.#setSpace(this.#spaceSelect!.value, { edited: true })
    }, { signal })

    // Reactive effects
    this.#previewEffectCleanup = effect(() => {
      const v = this.#value.value
      const gamut = this.#gamut.value
      const contrast = this.#contrast.value
      const shown = this.#heldDisplay(v)
      if (this.#infoInput && this.#editingField !== this.#infoInput && this.#infoInput.value !== shown) {
        this.#infoInput.value = shown
        // Slots are held per token, so an area drag (two or three channels
        // moving at once) can pad to a string wider than any value it really
        // produced and clip the end of the footer. Never trade jitter for a
        // clipped value: show the plain string and hold from these widths.
        if (shown !== v && this.#infoInput.scrollWidth > this.#infoInput.clientWidth) {
          this.#heldSlots = []
          this.#infoInput.value = this.#heldDisplay(v) // seeds the slots, returns v
        }
      }
      if (this.#chip) this.#chip.style.setProperty('--value', v)
      if (this.#textInput && this.#editingField !== this.#textInput && this.#textInput.value !== v) {
        this.#textInput.value = v
      }
      this.#announceValue(v)
      this.style.setProperty('--contrast', contrast)
      this.style.setProperty('--counter', contrast === 'white' ? 'black' : 'white')
      const gamutEl = this.#root.querySelector('.gamut') as HTMLElement
      if (gamutEl) {
        const gamutOrder = ['srgb', 'p3', 'rec2020', 'xyz']
        const idx = gamutOrder.indexOf(gamut)
        gamutEl.style.setProperty('--gamut-index', String(idx >= 0 ? idx : 0))
      }
      const preview = this.#root.querySelector('.preview') as HTMLElement
      if (preview) preview.style.setProperty('--value', v)

      // Update WCAG contrast scores
      const crW = this.#root.querySelector('.cr-w') as HTMLElement
      const crB = this.#root.querySelector('.cr-b') as HTMLElement
      if (crW && crB) {
        try {
          // Scored as painted: a translucent color over the panel backdrop
          const { white: cw, black: cb } = contrastRatios(v, this.#backdrop.value)
          crW.textContent = `${cw.toFixed(1)}:1`
          crB.textContent = `${cb.toFixed(1)}:1`
        } catch { }
      }
    })

    this.#errorEffectCleanup = effect(() => {
      const error = this.#error.value
      if (error) {
        this.setAttribute('data-error', '')
        if (this.#errorMessage) this.#errorMessage.textContent = error
        if (this.#textInput) this.#textInput.setAttribute('aria-invalid', 'true')
      } else {
        this.removeAttribute('data-error')
        if (this.#errorMessage) this.#errorMessage.textContent = ''
        if (this.#textInput) this.#textInput.setAttribute('aria-invalid', 'false')
      }
    })

    // Auto theme: the panel Canvas flips with the OS scheme
    this.#schemeQuery = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : null
    this.#schemeQuery?.addEventListener?.('change', this.#onSchemeChange)
    this.#panel?.addEventListener('transitionend', this.#onPanelTransition as EventListener)
    this.#colorSchemeEffectCleanup = effect(() => {
      const theme = this.#theme.value
      const colorScheme = theme === 'auto' ? 'light dark' : theme
      this.style.setProperty('color-scheme', colorScheme)
      this.#resolveBackdrop()
    })

    // Defaults
    if (!this.hasAttribute('value')) this.setAttribute('value', DEFAULT_VALUE)
    // `colorspace` beats `initial-colorspace`, and both beat the space `value`
    // names, whichever order they arrived in
    const authored = this.#authoredSpace
    this.#authoredSpace = null
    const authoredSpace = authored && this.#isOffered(authored) ? authored : null
    if (authored && !authoredSpace) this.#spacePicked = false
    const initialSpace = authoredSpace || this.#spacePicked ? null : this.#initialSpace()
    const startSpace = authoredSpace ?? initialSpace
    if (startSpace) {
      this.#space.value = startSpace
      // A value already converted on the way here (to the first `colorspaces`
      // entry, or by `colorspace`) starts over from the authored string. Under
      // `colorspace` it is normalized below, without rounding
      const origin = this.#switchOrigin
      if (origin?.shown === this.#value.value && origin.space !== startSpace) {
        try {
          const shown = authoredSpace ? origin.value : this.#convertTo(origin.value, startSpace)
          this.#switchOrigin = { ...origin, shown }
          this.#value.value = shown
          this.#attrsStale = true
        } catch { }
      }
    }
    if (this.#attrsStale) this.#writeBackAttrs()
    if (startSpace || !this.hasAttribute('colorspace')) {
      this.#programmaticUpdate = true
      this.setAttribute('colorspace', this.#space.value)
      this.#programmaticUpdate = false
    }

    this.#spaceSelect.value = this.#space.value

    // Normalize value on load so chroma (and other channels) are in consistent form
    // (e.g. percentage notation), matching what gencolor produces after any change.
    // parseIntoChannels is lossless, so this never changes an in-gamut color
    // (srgb/hex still clip to the sRGB gamut, as before). A
    // lowercase hex that already holds the same bytes is left exactly as
    // authored (#3366aa stays #3366aa, not #36a); anything else in hex mode
    // (red, rgb(), #ABC, #rrggbbff) is still converted to canonical hex
    if (!initialSpace) {
      try {
        const authored = this.#value.value
        const { ch } = parseIntoChannels(this.#space.value, authored)
        const normalized = gencolor(this.#space.value, ch)
        const keep = this.#space.value === 'hex' && /^#(?:[0-9a-f]{3}){1,2}$|^#(?:[0-9a-f]{4}){1,2}$/.test(authored)
          && expandHex(authored) === expandHex(normalized)
        this.#value.value = this.#hexOut(keep ? authored : normalized)
      } catch {}
    }

    this.#renderControls()
    this.#announceReady = true

    this.#defaultState ??= { value: this.#value.value, space: this.#space.value }
    this.#defaultState.picked ??= this.#spacePicked
    if (this.#pendingRestore !== null) {
      const state = this.#pendingRestore
      this.#pendingRestore = null
      this.formStateRestoreCallback(state)
    }
    this.#formValueEffectCleanup = effect(() => {
      this.#value.value
      this.#space.value
      this.#syncFormValue()
    })
    // A <label for> later in the document doesn't exist yet while the parser
    // is still connecting this element, so look again once parsing is done
    this.#syncAccessibleName()
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.#syncAccessibleName(), { once: true, signal })
    } else {
      queueMicrotask(() => this.#syncAccessibleName())
    }
  }

  // A property set before the element upgraded (common with frameworks)
  // shadows the class accessor; re-run it through the setter
  #upgradeProperty(prop: 'initialColorspace' | 'colorspace' | 'value' | 'name' | 'disabled' | 'defaultValue') {
    if (!Object.prototype.hasOwnProperty.call(this, prop)) return
    const v = (this as any)[prop]
    delete (this as any)[prop]
    ;(this as any)[prop] = v
  }

  /**
   * Read the panel's painted background (Canvas, or a ::part(panel) override)
   * into #backdrop. A translucent (glassy) panel is painted over the
   * white/black of the used color scheme, the best guess for the unknown page
   * behind it; that same fallback covers a panel whose background can't be
   * read (jsdom, a background-image).
   */
  #resolveBackdrop() {
    const theme = this.#theme.peek()
    const dark = theme === 'dark' || (theme === 'auto' && !!this.#schemeQuery?.matches)
    let backdrop = dark ? 'black' : 'white'
    try {
      const bg = this.#panel ? getComputedStyle(this.#panel as HTMLElement).backgroundColor : ''
      const parsed = bg ? parseCSSColor(bg) : null
      if (parsed && (parsed.alpha ?? 1) >= 1) backdrop = bg
      else if (parsed && (parsed.alpha ?? 0) > 0) {
        backdrop = serialize(compositeOver(parsed, backdrop), { format: 'color', inGamut: false } as any)
      }
    } catch { }
    if (backdrop !== this.#backdrop.peek()) this.#backdrop.value = backdrop
  }

  // A ::part(panel) or --canvas change from page CSS (a class-toggled dark
  // mode) never touches the theme attribute; the panel's 1ms background-color
  // transition reports it here so the text contrast doesn't go stale
  #onPanelTransition = (ev: TransitionEvent) => {
    if (ev.target === this.#panel && ev.propertyName === 'background-color') this.#resolveBackdrop()
  }

  /**
   * The footer text for `v` while a drag is live: each token after the color
   * function's name is padded at its start with figure spaces (digit-wide) to
   * the widest it has been this drag, so numbers read right-aligned and
   * nothing after them moves. Display only: el.value, change events and the
   * copy button keep the plain string. Hex has no tokens to hold.
   */
  #heldDisplay(v: string): string {
    const held = this.#heldSlots
    const m = held && /^(color\(\s*[\w-]+ |[\w-]+\()(.*)$/.exec(v)
    if (!held || !m) return v
    const parts = m[2].split(' ')
    if (held.length && held.length !== parts.length) held.length = 0 // alpha appeared/left
    return m[1] + parts.map((p, i) => {
      held[i] = Math.max(held[i] ?? 0, p.length)
      return ' '.repeat(held[i] - p.length) + p
    }).join(' ')
  }

  // Element.moveBefore() keeps listeners and state when this hook exists
  // (no disconnect + connect). Engines differ on the popover: Chromium keeps
  // it open, Firefox hides it with no toggle event, so re-read the real state
  // or the toggle command gets stuck on a stale #open.
  connectedMoveCallback() {
    const el = this.#panel as HTMLElement | undefined
    let isOpen = !!el && !el.hasAttribute('hidden')
    try {
      isOpen = el?.matches(':popover-open') ?? false
    } catch { }
    this.#open.value = isOpen
    // the anchor's scroll parents and any wrapping <label> may have changed
    this.#stopReposition()
    if (isOpen) this.#startReposition()
    this.#syncAccessibleName()
  }

  disconnectedCallback() {
    this.#connection?.abort()
    this.#connection = null
    // Removing an open popover hides it without a toggle event: drop the
    // stale open state (a toggle command would close instead of open) and
    // the scroll/resize observers that only run while open
    this.#open.value = false
    this.#stopReposition()
    // Removed mid-drag: the aborted window pointerup never releases the hold
    this.#heldSlots = null
    this.#schemeQuery?.removeEventListener?.('change', this.#onSchemeChange)
    this.#schemeQuery = null
    this.#panel?.removeEventListener('transitionend', this.#onPanelTransition as EventListener)
    this.#colorSchemeEffectCleanup?.()
    this.#previewEffectCleanup?.()
    this.#errorEffectCleanup?.()
    this.#areaPickerEffectCleanup?.()
    this.#formValueEffectCleanup?.()
    this.#labelObserver?.disconnect()
    this.#observedLabels = []
    this.#areaPickerGamutBoundariesEffectCleanup?.()
    this.#areaPicker?.unmount()
    this.#editingField = null
    this.#editStart = null
    this.#announceReady = false
    if (this.#announceTimeout !== null) {
      clearTimeout(this.#announceTimeout)
      this.#announceTimeout = null
    }
  }

  attributeChangedCallback(name: string, _old: string | null, value: string | null) {
    if (value === _old) return
    // Skip processing if this is from a programmatic update (avoid circular event emissions)
    if (this.#programmaticUpdate) return

    if (name === 'value' && typeof value === 'string') {
      try {
        const prevSpace = this.#space.value
        const fitted = this.#placeColor(value)
        this.#value.value = fitted.value
        this.#space.value = fitted.space
        if (fitted.value !== value) this.#writeBackAttrs()
        this.#syncPanel(this.#space.value !== prevSpace)
      } catch { }
    }
    if (name === 'colorspace' && value) {
      // Unknown spaces ("foo") are ignored; "HSL" and the "rgb" label resolve
      const next = toColorSpace(value)
      if (next && !this.#isOffered(next)) {
        // Not in the menu: the attribute goes back to the space in use
        this.#writeBackAttrs()
      } else if (next) {
        const prevSpace = this.#space.value
        this.#pickSpace(next)
        this.#space.value = next
        // Written back later during upgrade: see #writeBackAttrs()
        if (next !== value && this.#spaceSelect) {
          this.#programmaticUpdate = true
          this.setAttribute('colorspace', next)
          this.#programmaticUpdate = false
        }
        this.#syncPanel(next !== prevSpace)
      }
    }
    if (name === 'theme') {
      this.#theme.value = (value as Theme) || 'auto'
    }
    if (name === 'no-alpha') {
      this.#noAlpha.value = value !== null
      if (this.#controls) this.#renderControls()
    }
    if (name === 'colorspaces') this.#applySpaceList()
    if (name === 'aria-label') this.#syncAccessibleName()
    if (name === 'no-gamut-boundaries') {
      this.#showGamutBoundaries.value = value === null
    }
    if (name === 'no-hex-shorten') {
      this.#noHexShorten.value = value !== null
    }
  }

  // Point the value/colorspace attributes back at the color in use after the
  // `colorspaces` list moved it. Not during upgrade: a setAttribute from inside
  // attributeChangedCallback makes Chromium and Firefox drain the attribute
  // callbacks still queued for this element while #programmaticUpdate is set,
  // so the authored value/colorspace would be skipped. connectedCallback
  // writes them back once every attribute has been seen
  #attrsStale = false
  #writeBackAttrs() {
    if (!this.#spaceSelect) { this.#attrsStale = true; return }
    this.#attrsStale = false
    this.#programmaticUpdate = true
    if (this.hasAttribute('value')) this.setAttribute('value', this.#value.value)
    if (this.hasAttribute('colorspace')) this.setAttribute('colorspace', this.#space.value)
    this.#programmaticUpdate = false
  }

  // The menu: every space under its gamut group, or exactly the `colorspaces`
  // list in its own order (a curated list needs no grouping). With a single
  // space there is nothing to choose, so the menu hides
  #renderSpaceOptions() {
    if (!this.#spaceSelect) return
    const list = this.#spaceList()
    this.#spaceSelect.innerHTML = list
      ? list.map(spaceOption).join('')
      : SPACE_GROUPS.map(([label, spaces]) => `<optgroup label="${label}">${spaces.map(spaceOption).join('')}</optgroup>`).join('')
    const hadFocus = this.#root.activeElement === this.#spaceSelect
    this.#spaceSelect.hidden = list?.length === 1
    // A hidden menu can't hold focus; keep it in the panel, on the color text
    if (hadFocus && this.#spaceSelect.hidden) this.#infoInput?.focus({ preventScroll: true })
    this.#spaceSelect.value = this.#space.value
  }

  // The `colorspaces` list changed: rebuild the menu, and move a color whose
  // space just left it into the first offered space. Before the first render
  // (during upgrade) that move is silent, like the value attribute's
  #applySpaceList() {
    const space = this.#space.value
    if (!this.#isOffered(space)) {
      const fallback = this.#spaceList()![0]
      if (this.#spaceSelect) {
        this.#renderSpaceOptions()
        // The list moved it, nobody picked it
        this.#setSpace(fallback, { picked: false })
        return
      }
      try {
        // Fit the authored value attribute when the parser hasn't handed it
        // over yet (`colorspaces` before `value`), never the built-in default
        const authored = this.getAttribute('value')
        let from = this.#value.value
        let fromSpace = space
        if (authored && authored !== from) {
          try { fromSpace = this.#detectSpace(authored, parse(authored).spaceId, space); from = authored } catch { }
        }
        const fitted = this.#fitToOffered(from, fromSpace)
        this.#value.value = fitted.value
        this.#space.value = fitted.space
        this.#writeBackAttrs()
      } catch { }
    }
    this.#renderSpaceOptions()
  }

  // Bring the panel's space select, sliders and number fields in line with a
  // value or space that arrived from outside the panel (the value property,
  // a value/colorspace attribute, a form restore). Before the first render
  // there is nothing to sync; connectedCallback renders from current state
  #syncPanel(spaceChanged: boolean) {
    // A slider/number edit still waiting for its frame would write its old
    // color over the one that just arrived
    this.#cancelPendingApply?.()
    if (this.#spaceSelect) this.#spaceSelect.value = this.#space.value
    if (!this.#controlsUpdate) return
    if (spaceChanged) this.#renderControls()
    else this.#updateControls()
  }

  // `change` fires for every update, code's included. `edited` marks one the
  // user made that moved the color: like <input type="color">, that fires
  // `input` first, and setting `value` from code never does
  #emitChange(edited = false) {
    if (edited) this.dispatchEvent(new CustomEvent<ChangeDetail>('input', { detail: this.#changeDetail(), bubbles: true, composed: true }))
    this.dispatchEvent(new CustomEvent<ChangeDetail>('change', { detail: this.#changeDetail(), bubbles: true }))
  }

  #changeDetail(): ChangeDetail {
    // value is always a parsed, valid color by now; the fallback only guards the event
    let coords: [number, number, number] = [0, 0, 0], alpha = 1
    try { ({ coords, alpha } = this.getCoords()) } catch { }
    return { value: this.#value.value, colorspace: this.#space.value, gamut: this.#gamut.value, coords, alpha }
  }

  // The footer field used to be an <output>, whose implicit role="status"
  // announced the color to screen readers. An <input> doesn't, so mirror the
  // value into a live region — but only once it settles, since announcing
  // every frame of a slider or area drag is unusable. Typing is skipped
  // entirely; the field already echoes what the user entered.
  #announceValue(v: string) {
    if (!this.#valueLiveRegion || !this.#announceReady) return
    if (this.#announceTimeout !== null) clearTimeout(this.#announceTimeout)
    this.#announceTimeout = window.setTimeout(() => {
      this.#announceTimeout = null
      if (this.#editingField) return
      if (this.#valueLiveRegion) this.#valueLiveRegion.textContent = v
    }, ANNOUNCE_DELAY)
  }

  #validateAndSetColor(rawValue: string): boolean {
    const inputValue = preprocessColorInput(rawValue ?? '')
    if (!inputValue) return false

    try {
      const parsed = parse(inputValue)
      // A color typed in a space the menu leaves out lands in the first
      // offered one
      const fitted = this.#fitToOffered(inputValue, this.#detectSpace(inputValue, parsed.spaceId, this.#space.value))
      const nextSpace = fitted.space
      const spaceChanged = nextSpace !== this.#space.value
      this.#cancelPendingApply?.()

      // Update value and colorspace (typed short hex grows to 6/8 digits
      // under `no-hex-shorten`)
      const committed = this.#hexOut(fitted.value)
      const edited = spaceChanged || committed !== this.#value.value
      if (spaceChanged) this.#pickSpace(nextSpace)
      this.#space.value = nextSpace
      this.#value.value = committed
      this.#programmaticUpdate = true
      this.setAttribute('value', committed)
      this.setAttribute('colorspace', nextSpace)
      this.#programmaticUpdate = false
      if (this.#spaceSelect) this.#spaceSelect.value = nextSpace
      this.#emitChange(edited)

      // Keep sliders and numeric inputs in step with the committed string
      if (spaceChanged) this.#renderControls()
      else this.#updateControls()
      return true
    } catch {
      return false
    }
  }

  // Put back an exact value/space pair without re-detecting the space, so an
  // abandoned edit lands back where it started even when the space came from
  // `initial-colorspace` rather than the value string
  #restoreColor(value: string, space: ColorSpace, { silent = false, edited = false } = {}) {
    // A reset target, saved form state or Escape snapshot can name a space
    // the `colorspaces` list has since dropped: it lands in an offered one
    try { ({ value, space } = this.#fitToOffered(value, space)) } catch { }
    const spaceChanged = space !== this.#space.value
    this.#space.value = space
    this.#value.value = value
    this.#programmaticUpdate = true
    this.setAttribute('value', value)
    this.setAttribute('colorspace', space)
    this.#programmaticUpdate = false
    this.#syncPanel(spaceChanged)
    if (!silent) this.#emitChange(edited)
  }

  // ──────────────────────────────────────────────────────────────────────────────
  // Positioning system
  // ──────────────────────────────────────────────────────────────────────────────
  #lastPlacement: Placement | null = null
  #lastPanelSize: Size | null = null
  #cleanup: Array<() => void> = []
  // The anchor those cleanups observe
  #followed: HTMLElement | null = null
  #rafId: number | null = null

  // The stylesheet's anchor positioning places the panel at the built-in
  // trigger, above or below it. That's all it can do: for any other opener, or
  // when the panel is taller than the room on both sides (a phone in
  // landscape), #positionNow() places it instead
  #usingCSSAnchor(panel: HTMLElement) {
    const anchor = this.#anchor.value ?? this.#lastInvoker ?? this.#internalTrigger
    if (!supportsAnchor || !anchor || anchor !== this.#internalTrigger) return false
    // Page CSS made it an inline picker: leave it in the flow
    if (!panel.dataset.placement && getComputedStyle(panel).position !== 'fixed') return true
    const { top, bottom } = anchor.getBoundingClientRect()
    // On-screen room: a trigger scrolled out of view adds none
    const vh = window.innerHeight
    const room = Math.max(Math.min(top, vh), vh - Math.max(bottom, 0)) - CSS_ANCHOR_GAP
    return this.#measurePanel(panel).height <= room
  }

  #startReposition() {
    const anchor = this.#anchor.value ?? this.#lastInvoker ?? this.#internalTrigger
    // show(another) while open moves the panel and follows the new anchor
    if (this.#cleanup.length && anchor === this.#followed) return
    this.#stopReposition()
    this.#followed = anchor ?? null
    this.#scheduleReposition()

    if (!anchor || !this.#panel) return

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => this.#scheduleReposition())
      ro.observe(anchor)
      ro.observe(this.#panel)
      ro.observe(document.documentElement)
      this.#cleanup.push(() => ro.disconnect())
    } else {
      const onResize = () => this.#scheduleReposition()
      window.addEventListener('resize', onResize)
      this.#cleanup.push(() => window.removeEventListener('resize', onResize))
    }

    if (window.visualViewport) {
      const onVV = () => this.#scheduleReposition()
      window.visualViewport.addEventListener('resize', onVV)
      window.visualViewport.addEventListener('scroll', onVV)
      this.#cleanup.push(() => {
        window.visualViewport?.removeEventListener('resize', onVV)
        window.visualViewport?.removeEventListener('scroll', onVV)
      })
    }

    const scrollParents = getScrollParents(anchor)
    scrollParents.forEach((sp) => {
      const onScroll = () => this.#scheduleReposition()
      sp.addEventListener('scroll', onScroll, { passive: true })
      this.#cleanup.push(() => sp.removeEventListener('scroll', onScroll))
    })

    if (typeof IntersectionObserver !== 'undefined') {
      const io = new IntersectionObserver(() => this.#scheduleReposition(), { threshold: 0 })
      io.observe(anchor)
      this.#cleanup.push(() => io.disconnect())
    }
  }

  #stopReposition() {
    this.#cleanup.forEach((fn) => fn())
    this.#cleanup = []
    if (this.#rafId !== null) {
      cancelAnimationFrame(this.#rafId)
      this.#rafId = null
    }
  }

  #scheduleReposition() {
    if (this.#rafId !== null) return
    this.#rafId = requestAnimationFrame(() => {
      this.#rafId = null
      this.#positionNow()
    })
  }

  #positionNow() {
    if (!this.#panel) return
    const panel = this.#panel as HTMLElement
    if (this.#usingCSSAnchor(panel)) {
      if (panel.dataset.placement) {
        delete panel.dataset.placement
        for (const prop of ['position', 'left', 'top', 'max-height', 'overflow']) panel.style.removeProperty(prop)
      }
      return
    }
    // [data-placement] switches the stylesheet's position-area off, so left
    // and top count from the viewport rather than from the built-in trigger
    panel.dataset.placement ??= 'bottom-center'
    panel.style.position = 'fixed'

    const anchorRect = this.#getAnchorRect()
    const insets = getSafeAreaInsets()
    const viewport = getViewportClampRect(insets)
    const natural = this.#measurePanel(panel)
    const maxPanelHeight = viewport.bottom - viewport.top
    const size = { width: natural.width, height: Math.min(natural.height, maxPanelHeight) }

    const candidates = computeCandidates(anchorRect, size)
    // Beside the anchor the panel can slide up or down without covering it
    for (const c of candidates) {
      if (!/^(right|left)/.test(c.placement)) continue
      c.top = Math.min(Math.max(c.top, viewport.top), viewport.bottom - size.height)
      c.bottom = c.top + size.height
    }
    const pick = findFirstFitOrMaxArea(candidates, viewport, this.#lastPlacement)
    this.#lastPlacement = pick.placement

    const left = Math.round(Math.min(Math.max(pick.left, viewport.left), viewport.right - size.width))
    let top = Math.round(Math.min(Math.max(pick.top, viewport.top), viewport.bottom - size.height))

    // Fix overlap: if "top" placement got clamped into the anchor, flip to
    // bottom, unless that would push it off the screen
    const below = Math.round(anchorRect.bottom + GUTTER)
    if (pick.placement.startsWith('top') && top + size.height > anchorRect.top - GUTTER && below + size.height <= viewport.bottom) {
      top = below
      pick.placement = pick.placement.replace('top', 'bottom') as Placement
    }

    if (natural.height > maxPanelHeight) {
      panel.style.maxHeight = `${maxPanelHeight}px`
      panel.style.overflow = 'auto'
    } else if (panel.style.maxHeight) {
      panel.style.maxHeight = ''
      panel.style.overflow = ''
    }

    panel.style.left = `${left}px`
    panel.style.top = `${top}px`
    panel.dataset.placement = pick.placement
  }

  #getAnchorRect(): Rect {
    const anchor = this.#anchor.value ?? this.#lastInvoker ?? this.#internalTrigger ?? this

    if (!anchor.isConnected) {
      const vw = window.visualViewport?.width ?? window.innerWidth
      const vh = window.visualViewport?.height ?? window.innerHeight
      const cx = vw / 2
      const cy = vh / 2
      return { left: cx, top: cy, right: cx, bottom: cy, width: 0, height: 0 }
    }
    const rect = anchor.getBoundingClientRect()
    return {
      left: rect.left,
      top: rect.top,
      right: rect.right,
      bottom: rect.bottom,
      width: rect.width,
      height: rect.height,
    }
  }

  // The panel's own size, whatever it was last clamped or moved to: measuring
  // the clamped box read as "fits now" and unclamped it again, every frame.
  // offsetWidth/Height also ignore the entrance animation's scale
  #measurePanel(panel: HTMLElement): Size {
    if (panel.offsetHeight > 0) {
      const { left, maxHeight, overflow } = panel.style
      const scrolled = panel.scrollTop
      if (panel.dataset.placement) panel.style.left = '0px'
      panel.style.maxHeight = panel.style.overflow = ''
      const size = { width: panel.offsetWidth, height: panel.offsetHeight }
      Object.assign(panel.style, { left, maxHeight, overflow })
      if (scrolled) panel.scrollTop = scrolled
      return (this.#lastPanelSize = size)
    }

    const rect = panel.getBoundingClientRect()
    if (rect.width > 0 && rect.height > 0) {
      this.#lastPanelSize = { width: rect.width, height: rect.height }
      return this.#lastPanelSize
    }

    const saved = {
      display: panel.style.display,
      position: panel.style.position,
      left: panel.style.left,
      top: panel.style.top,
      visibility: panel.style.visibility,
      maxHeight: panel.style.maxHeight,
    }
    panel.style.display = 'block'
    panel.style.position = 'fixed'
    panel.style.left = '-99999px'
    panel.style.top = '0'
    panel.style.visibility = 'hidden'
    panel.style.maxHeight = 'none'

    const rect2 = panel.getBoundingClientRect()
    panel.style.display = saved.display
    panel.style.position = saved.position
    panel.style.left = saved.left
    panel.style.top = saved.top
    panel.style.visibility = saved.visibility
    panel.style.maxHeight = saved.maxHeight

    if (rect2.width > 0 && rect2.height > 0) {
      this.#lastPanelSize = { width: rect2.width, height: rect2.height }
      return this.#lastPanelSize
    }

    return this.#lastPanelSize ?? { width: 560, height: 400 }
  }

  // ──────────────────────────────────────────────────────────────────────────────
  // Control rendering
  // ──────────────────────────────────────────────────────────────────────────────
  #renderControls() {
    if (this.#controlsEffectCleanup) this.#controlsEffectCleanup()
    // Drop the old controls' queued apply: it would overwrite the new state
    this.#cancelPendingApply?.()
    const space = this.#space.value
    if (!this.#controls) return
    const current = parseIntoChannels(space, this.#value.value)
    const ch = current.ch
    const updaters: Array<(ch: ChannelRecord) => void> = []

    const channelSignals: Record<string, ReturnType<typeof signal<string>>> = {}
    Object.keys(ch).forEach(key => {
      channelSignals[key] = signal(String(ch[key]))
    })

    let rafId: number | null = null
    let pendingApply: (() => void) | null = null
    this.#cancelPendingApply = () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      rafId = null
      pendingApply = null
    }

    const stripLeadingZeros = (s: string) => s.replace(/^0+(\d)/, '$1').replace(/^0\./, '.')

    const make =(label: string, key: string, min: number, max: number, step = 1, bg?: string, bgColor?: string) => {
      const wrapHue = key === 'H'
      const isLabAB = (key === 'A' || key === 'B') && (space === 'lab' || space === 'oklab')
      const isPercentage = !isLabAB && ['L', 'S', 'C', 'W', 'B', 'R', 'G', 'ALP'].includes(key)
      const isAngle = key === 'H'
      // ch holds lossless channel values; the number field shows them at
      // display precision (whole percents/degrees). Only chroma is clamped (to
      // the slider's 100%, as edits do): out-of-range wide-gamut/HDR channels
      // like color(display-p3 -0.1 0.5 1.2) show their real value
      const clampsDisplay = key === 'C' && (space === 'oklch' || space === 'lch')
      const shown = (v: string | number | undefined) => {
        const n = Number(v ?? 0)
        return formatChannel(space, key, clampsDisplay ? Math.max(min, Math.min(max, n)) : n)
      }

      const group = document.createElement('div')
      group.className = 'control'
      const lab = document.createElement('label')
      lab.textContent = label
      const titleMap: Record<string, string> = {
        'L': 'Lightness',
        'C': 'Chroma',
        'H': 'Hue',
        'S': 'Saturation',
        'A': 'A (green-red axis)',
        'W': 'Whiteness',
        'R': 'Red',
        'G': 'Green',
        'ALP': 'Alpha'
      }
      if (key === 'B') {
        if (space === 'oklab' || space === 'lab') {
          lab.title = 'B (blue-yellow axis)'
        } else if (space === 'hwb') {
          lab.title = 'Blackness'
        } else {
          lab.title = 'Blue'
        }
      } else if (titleMap[key]) {
        lab.title = titleMap[key]
      }
      const range = document.createElement('input')
      range.type = 'range'
      range.min = String(min)
      range.max = String(max)
      range.step = String(step)
      range.classList.add(`ch-${key.toLowerCase()}`)
      if (bg) range.style.backgroundImage = bg
      if (bgColor) range.style.backgroundColor = bgColor
      range.value = String(ch[key] ?? 0)
      // The visible label is a single letter ("L", "C") sitting beside the
      // controls, not wrapping or pointing at them, so screen readers met
      // eight nameless "slider 70" / "spin button 70" controls. Name both by
      // the channel and give the slider its unit, as the area already does
      const name = lab.title || label
      const id = `ch-${key.toLowerCase()}-range`
      range.id = id
      lab.htmlFor = id
      range.setAttribute('aria-label', name)
      const unit = isAngle ? ' degrees' : isPercentage ? '%' : ''
      if (key === 'ALP') {
        range.classList.add('alpha')
        try {
          const c0 = gencolor(space, { ...ch, ALP: '0' })
          const c1 = gencolor(space, { ...ch, ALP: '100' })
          const interpSpace = space === 'hsl' ? 'hsl' : (space === 'lch' ? 'lch' : (space === 'oklch' ? 'oklch' : 'oklab'))
          range.style.background = `linear-gradient(to right in ${interpSpace}, ${c0}, ${c1}), var(--checker)`
        } catch { }
      }
      const num = document.createElement('input')
      num.type = 'number'
      num.min = isLabAB ? '0' : String(min)
      num.max = isLabAB ? String(Math.max(Math.abs(min), Math.abs(max))) : String(max)
      num.step = String(step)
      num.classList.add(`ch-${key.toLowerCase()}`)
      num.setAttribute('aria-label', name)
      const syncValueText = () => {
        const text = `${shown(ch[key])}${unit}`
        range.setAttribute('aria-valuetext', text)
        // The field's unit and lab/oklab a/b sign are visual <sup>s (hidden
        // from the a11y tree below): without this, -0.12 is read as "0.12"
        num.setAttribute('aria-valuetext', text)
      }
      syncValueText()
      num.value = isLabAB ? String(Math.abs(Number(shown(ch[key])))) : shown(ch[key])

      const numWrapper = document.createElement('div')
      numWrapper.className = 'num-wrapper'
      numWrapper.appendChild(num)
      if (isPercentage || isAngle) {
        const unit = document.createElement('sup')
        unit.textContent = isAngle ? '°' : '%'
        unit.setAttribute('aria-hidden', 'true')
        numWrapper.appendChild(unit)
      }
      let signSup: HTMLElement | null = null
      if (isLabAB) {
        signSup = document.createElement('sup')
        signSup.setAttribute('aria-hidden', 'true')
        const val = Number(ch[key] ?? 0)
        // Sign of the displayed number, so -0.4 shows +0, never −0
        signSup.textContent = Number(shown(val)) < 0 ? '−' : '+'
        numWrapper.appendChild(signSup)
        num.value = stripLeadingZeros(String(Math.abs(Number(shown(val)))))
      }

      const apply = () => {
        const next = this.#hexOut(gencolor(space, ch))
        const edited = next !== this.#value.value
        this.#value.value = next
        this.#programmaticUpdate = true
        this.setAttribute('value', next)
        this.#programmaticUpdate = false
        this.#emitChange(edited)
      }

      // What the number field shows for ch[key]. While the user is typing in
      // it, leave text that already reads as that number alone ("0." or "-"
      // mid-entry): rewriting it would throw away the keystroke
      const syncNum = (typing: boolean) => {
        const n = Number(shown(ch[key]))
        const text = isLabAB ? stripLeadingZeros(String(Math.abs(n))) : shown(ch[key])
        if (isLabAB && signSup) signSup.textContent = n < 0 ? '−' : '+'
        if (typing && num.value !== '' && Number(num.value) === Number(text)) return
        num.value = text
      }
      // An unfinished entry ("-", ".", or an emptied field) reads as "" with no
      // number in it yet: wait for the next keystroke instead of taking it as
      // 0. Leaving the field puts the current value back
      num.addEventListener('blur', () => syncNum(false))

      const onInput = (ev: Event) => {
        const target = ev.target as HTMLInputElement
        if (target === num && num.value.trim() === '') return
        let val = Number(target.value)
        if (!Number.isFinite(val)) return
        if (isLabAB && target === num && val >= 0) {
          // number input shows the absolute value; the sign comes from the
          // sup, unless the user typed a minus themselves (-20 means -20)
          val = val * (signSup && signSup.textContent === '−' ? -1 : 1)
        }
        if (wrapHue) {
          val = ((val % 360) + 360) % 360
        } else {
          val = Math.max(min, Math.min(max, val))
        }
        const formatted = formatChannel(space, key, val)
        ch[key] = formatted
        channelSignals[key].value = formatted
        // keep controls in sync
        range.value = String(ch[key])
        syncValueText()
        syncNum(target === num)
        pendingApply = apply
        if (rafId === null) {
          rafId = requestAnimationFrame(() => {
            rafId = null
            if (pendingApply) {
              pendingApply()
              pendingApply = null
            }
          })
        }
      }

      num.addEventListener('keydown', (ev: KeyboardEvent) => {
        if (ev.key !== 'ArrowUp' && ev.key !== 'ArrowDown') return
        // lab/oklab a and b show their magnitude (sign in the sup), so the
        // native step would move the magnitude: stuck at 0 (min) and backwards
        // below it. Step the signed value instead, like Shift+Arrow does
        if (!ev.shiftKey && !ev.altKey && !isLabAB) return
        ev.preventDefault()
        const dir = ev.key === 'ArrowUp' ? 1 : -1
        const delta = ev.shiftKey ? step * 10 : ev.altKey ? step * 0.1 : step
        let val = Number(num.value) * (isLabAB && signSup?.textContent === '−' ? -1 : 1)
        val += dir * delta
        if (wrapHue) {
          val = ((val % 360) + 360) % 360
        } else {
          val = Math.max(min, Math.min(max, val))
        }
        const formatted = formatChannel(space, key, val)
        ch[key] = formatted
        channelSignals[key].value = formatted
        range.value = String(ch[key])
        syncValueText()
        syncNum(false)
        pendingApply = apply
        if (rafId === null) {
          rafId = requestAnimationFrame(() => {
            rafId = null
            if (pendingApply) {
              pendingApply()
              pendingApply = null
            }
          })
        }
      })

      // Sync this control from an externally-changed value (area picker drags)
      // without rebuilding the DOM
      updaters.push((newCh) => {
        const raw = newCh[key]
        if (raw === undefined) return
        ch[key] = raw
        if (channelSignals[key]) channelSignals[key].value = String(raw)
        range.value = String(raw)
        syncValueText()
        if (isLabAB) {
          const n = Number(shown(raw))
          if (signSup) signSup.textContent = n < 0 ? '−' : '+'
          num.value = stripLeadingZeros(String(Math.abs(n)))
        } else {
          num.value = shown(raw)
        }
      })

      range.addEventListener('input', onInput)
      num.addEventListener('input', onInput)
      group.append(lab, range, numWrapper)
      return group
    }

    this.#controls.innerHTML = ''

    if (space === 'oklab') {
      const alphaControl = make('A', 'ALP', 0, 100, 1)
      if (this.#noAlpha.value) alphaControl.style.display = 'none'
      this.#controls.append(
        make('L', 'L', 0, 100, 1, 'linear-gradient(in oklab to right, black, white)'),
        make('A', 'A', -0.5, 0.5, 0.01, 'linear-gradient(to right in oklab, oklab(65% -.5 .5), oklab(65% .5 .5))'),
        make('B', 'B', -0.5, 0.5, 0.01, 'linear-gradient(to right in oklab, oklab(47% -.03 -.32), oklab(96% 0 .25))'),
        alphaControl
      )
      const alphaRange = this.#controls.querySelector<HTMLInputElement>('input[type="range"].ch-alp')
      this.#controlsEffectCleanup = effect(() => {
        const L = channelSignals.L.value || '50'
        const A = channelSignals.A.value || '0'
        const B = channelSignals.B.value || '0'
        if (alphaRange) {
          alphaRange.style.background = `linear-gradient(to right in oklab, oklab(${L}% ${A} ${B} / 0%), oklab(${L}% ${A} ${B} / 100%)), var(--checker)`
        }
      })
    } else if (space === 'oklch') {
      const alphaControl = make('A', 'ALP', 0, 100, 1)
      if (this.#noAlpha.value) alphaControl.style.display = 'none'
      this.#controls.append(
        make('L', 'L', 0, 100, 1, 'linear-gradient(in oklab to right, black, white)'),
        make('C', 'C', 0, 100, 1, `linear-gradient(in oklch to right, oklch(${ch.L ?? 0}% 1% ${ch.H ?? 0}), oklch(${ch.L ?? 0}% 100% ${ch.H ?? 0}))`),
        make('H', 'H', 0, 359, 1, 'linear-gradient(to right in oklch longer hue, oklch(90% 75% 0), oklch(90% 75% 0))'),
        alphaControl
      )
      const cRange = this.#controls.querySelector<HTMLInputElement>('input[type="range"].ch-c')
      const alphaRange = this.#controls.querySelector<HTMLInputElement>('input[type="range"].ch-alp')
      this.#controlsEffectCleanup = effect(() => {
        const L = channelSignals.L.value || '0'
        const C = channelSignals.C.value || '0'
        const H = channelSignals.H.value || '0'
        if (cRange) {
          cRange.style.backgroundImage = `linear-gradient(in oklch to right, oklch(${L}% 1% ${H}deg), oklch(${L}% 100% ${H}deg))`
        }
        if (alphaRange) {
          alphaRange.style.background = `linear-gradient(to right in oklch, oklch(${L}% ${C}% ${H} / 0%), oklch(${L}% ${C}% ${H} / 100%)), var(--checker)`
        }
      })
    } else if (space === 'lab') {
      const alphaControl = make('A', 'ALP', 0, 100, 1)
      if (this.#noAlpha.value) alphaControl.style.display = 'none'
      this.#controls.append(
        make('L', 'L', 0, 100, 1, 'linear-gradient(in lab to right, black, white)'),
        make('A', 'A', -160, 160, 1, 'linear-gradient(to right in oklab, lab(85% -100 100), lab(55% 100 100))'),
        make('B', 'B', -160, 160, 1, 'linear-gradient(to right in oklab, lab(31% 70 -120), lab(96% 0 120))'),
        alphaControl
      )
      const alphaRange = this.#controls.querySelector<HTMLInputElement>('input[type="range"].ch-alp')
      this.#controlsEffectCleanup = effect(() => {
        const L = channelSignals.L.value || '50'
        const A = channelSignals.A.value || '0'
        const B = channelSignals.B.value || '0'
        if (alphaRange) {
          alphaRange.style.background = `linear-gradient(to right in lab, lab(${L}% ${A} ${B} / 0%), lab(${L}% ${A} ${B} / 100%)), var(--checker)`
        }
      })
    } else if (space === 'lch') {
      const alphaControl = make('A', 'ALP', 0, 100, 1)
      if (this.#noAlpha.value) alphaControl.style.display = 'none'
      this.#controls.append(
        make('L', 'L', 0, 100, 1, 'linear-gradient(in lab to right, black, white)'),
        make('C', 'C', 0, 100, 1, `linear-gradient(in lch to right, lch(${ch.L ?? 0}% 1% ${ch.H ?? 0}), lch(${ch.L ?? 0}% 100% ${ch.H ?? 0}))`),
        make('H', 'H', 0, 359, 1, 'linear-gradient(to right in lch longer hue, lch(90% 75% 0), lch(90% 75% 0))'),
        alphaControl
      )
      const cRange = this.#controls.querySelector<HTMLInputElement>('input[type="range"].ch-c')
      const alphaRange = this.#controls.querySelector<HTMLInputElement>('input[type="range"].ch-alp')
      this.#controlsEffectCleanup = effect(() => {
        const L = channelSignals.L.value || '50'
        const C = channelSignals.C.value || '0'
        const H = channelSignals.H.value || '0'
        if (cRange) {
          cRange.style.backgroundImage = `linear-gradient(in lch to right, lch(${L}% 1% ${H}), lch(${L}% 100% ${H}))`
        }
        if (alphaRange) {
          alphaRange.style.background = `linear-gradient(to right in lch, lch(${L}% ${C}% ${H} / 0%), lch(${L}% ${C}% ${H} / 100%)), var(--checker)`
        }
      })
    } else if (space === 'hsl') {
      const alphaControl = make('A', 'ALP', 0, 100, 1)
      if (this.#noAlpha.value) alphaControl.style.display = 'none'
      this.#controls.append(
        make('H', 'H', 0, 359, 1, 'linear-gradient(to right in hsl longer hue, hsl(0 100% 50%), hsl(360 100% 50%))'),
        make('S', 'S', 0, 100, 1, `linear-gradient(in hsl to right, hsl(${ch.H ?? 0} 0% ${ch.L ?? 50}% / 100%), hsl(${ch.H ?? 0} 100% ${ch.L ?? 50}% / 100%))`),
        make('L', 'L', 0, 100, 1, `linear-gradient(in oklab to right, hsl(${ch.H ?? 0} ${ch.S ?? 100}% 0%), hsl(${ch.H ?? 0} ${ch.S ?? 100}% 100%))`),
        alphaControl
      )
      const sRange = this.#controls.querySelector<HTMLInputElement>('input[type="range"].ch-s')
      const lRange = this.#controls.querySelector<HTMLInputElement>('input[type="range"].ch-l')
      const alphaRange = this.#controls.querySelector<HTMLInputElement>('input[type="range"].ch-alp')
      this.#controlsEffectCleanup = effect(() => {
        const H = channelSignals.H.value || '0'
        const S = channelSignals.S.value || '100'
        const L = channelSignals.L.value || '50'
        if (sRange) {
          sRange.style.backgroundImage = `linear-gradient(in hsl to right, hsl(${H} 0% ${L}% / 100%), hsl(${H} 100% ${L}% / 100%))`
        }
        if (lRange) {
          lRange.style.backgroundImage = `linear-gradient(in oklab to right, hsl(${H} ${S}% 0%), hsl(${H} ${S}% 100%))`
        }
        if (alphaRange) {
          alphaRange.style.background = `linear-gradient(to right in hsl, hsl(${H} ${S}% ${L}% / 0%), hsl(${H} ${S}% ${L}% / 100%)), var(--checker)`
        }
      })
    } else if (space === 'hwb') {
      const alphaControl = make('A', 'ALP', 0, 100, 1)
      if (this.#noAlpha.value) alphaControl.style.display = 'none'
      this.#controls.append(
        make('H', 'H', 0, 359, 1, 'linear-gradient(to right in hsl longer hue, hsl(0 100% 50%), hsl(360 100% 50%))'),
        make('W', 'W', 0, 100, 1, 'linear-gradient(to right in oklab, #fff0, #fff)', 'black'),
        make('B', 'B', 0, 100, 1, 'linear-gradient(to right in oklab, #0000, #000)', 'white'),
        alphaControl
      )
      const alphaRange = this.#controls.querySelector<HTMLInputElement>('input[type="range"].ch-alp')
      this.#controlsEffectCleanup = effect(() => {
        const H = channelSignals.H.value || '0'
        const W = channelSignals.W.value || '0'
        const B = channelSignals.B.value || '0'
        if (alphaRange) {
          alphaRange.style.background = `linear-gradient(to right in hwb, hwb(${H} ${W}% ${B}% / 0%), hwb(${H} ${W}% ${B}% / 100%)), var(--checker)`
        }
      })
    } else if (space === 'srgb' || space === 'hex') {
      const alphaControl = make('A', 'ALP', 0, 100, 1)
      if (this.#noAlpha.value) alphaControl.style.display = 'none'
      this.#controls.append(
        make('R', 'R', 0, 100, 1, 'linear-gradient(to right in oklab, #f000, #f00)', 'black'),
        make('G', 'G', 0, 100, 1, 'linear-gradient(to right in oklab, #0f00, #0f0)', 'black'),
        make('B', 'B', 0, 100, 1, 'linear-gradient(to right in oklab, #00f0, #00f)', 'black'),
        alphaControl
      )
      const alphaRange = this.#controls.querySelector<HTMLInputElement>('input[type="range"].ch-alp')
      this.#controlsEffectCleanup = effect(() => {
        const R = channelSignals.R.value || '0'
        const G = channelSignals.G.value || '0'
        const B = channelSignals.B.value || '0'
        if (alphaRange) {
          alphaRange.style.background = `linear-gradient(to right in srgb, rgb(${R}% ${G}% ${B}% / 0%), rgb(${R}% ${G}% ${B}% / 100%)), var(--checker)`
        }
      })
    } else if (isRGBLike(space)) {
      const alphaControl = make('A', 'ALP', 0, 100, 1)
      if (this.#noAlpha.value) alphaControl.style.display = 'none'
      this.#controls.append(
        make('R', 'R', 0, 100, 1, 'linear-gradient(to right in oklab, #f000, #f00)', 'black'),
        make('G', 'G', 0, 100, 1, 'linear-gradient(to right in oklab, #0f00, #0f0)', 'black'),
        make('B', 'B', 0, 100, 1, 'linear-gradient(to right in oklab, #00f0, #00f)', 'black'),
        alphaControl
      )
      const alphaRange = this.#controls.querySelector<HTMLInputElement>('input[type="range"].ch-alp')
      this.#controlsEffectCleanup = effect(() => {
        const R = channelSignals.R.value || '0'
        const G = channelSignals.G.value || '0'
        const B = channelSignals.B.value || '0'
        if (alphaRange) {
          const c0 = gencolor(space, { ...ch, R, G, B, ALP: '0' })
          const c1 = gencolor(space, { ...ch, R, G, B, ALP: '100' })
          alphaRange.style.background = `linear-gradient(to right, ${c0}, ${c1}), var(--checker)`
        }
      })
    }

    this.#controlsUpdate = (newCh) => {
      batch(() => updaters.forEach((update) => update(newCh)))
    }
  }

  // Sync existing control inputs from the current value without rebuilding the
  // DOM — called on every area-picker change, including per-move during drags
  #updateControls() {
    if (!this.#controlsUpdate) {
      this.#renderControls()
      return
    }
    try {
      const { ch } = parseIntoChannels(this.#space.value, this.#value.value)
      this.#controlsUpdate(ch)
    } catch { }
  }
}

customElements.define('color-input', ColorInput)

declare global {
  interface HTMLElementTagNameMap { 'color-input': ColorInput }
}
