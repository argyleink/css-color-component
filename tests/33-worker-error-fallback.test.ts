import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import './setup'

// A CSP without `blob:` in worker-src doesn't make `new Worker()` throw: the
// load fails later with an error event. The render that was in flight must
// then be redone on the main thread, or the area stays blank.
const workers: FakeWorker[] = []
class FakeWorker {
  onmessage: ((e: MessageEvent) => void) | null = null
  onerror: ((e: Event) => void) | null = null
  posted: any[] = []
  terminated = false
  constructor() { workers.push(this) }
  postMessage(msg: any) { this.posted.push(msg) }
  terminate() { this.terminated = true }
}
vi.mock('../src/area-picker.worker.ts?worker&inline', () => ({ default: FakeWorker }))

const frame = () => new Promise(r => requestAnimationFrame(() => r(null)))

describe('area worker failing after construction', () => {
  let el: any
  let getContext: { mockRestore(): void; mockClear(): void }

  beforeEach(async () => {
    await import('../src/index')
    workers.length = 0
    getContext = vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(() => null)
    el = document.createElement('color-input')
    el.setAttribute('value', 'oklch(70% 0.15 250)')
    document.body.appendChild(el)
    await frame()
    await frame()
  })

  afterEach(() => {
    el.remove()
    getContext.mockRestore()
  })

  it('renders through the worker while it works', () => {
    expect(workers).toHaveLength(1)
    expect(workers[0].posted).toHaveLength(1)
    expect(getContext).not.toHaveBeenCalled()
  })

  it('redoes the dropped render on the main thread when the worker errors', async () => {
    const worker = workers[0]
    worker.onerror!(new Event('error'))
    expect(worker.terminated).toBe(true)
    await frame()
    // the main-thread renderer painted (it asks a scratch canvas for a 2d context)
    expect(getContext).toHaveBeenCalledWith('2d', expect.anything())
    // and never went back to the dead worker
    expect(worker.posted).toHaveLength(1)
  })

  it('keeps rendering on the main thread after the worker is gone', async () => {
    workers[0].onerror!(new Event('error'))
    await frame()
    getContext.mockClear()
    el.value = 'oklch(60% 0.2 30)'
    await frame()
    await frame()
    expect(getContext).toHaveBeenCalled()
    expect(workers[0].posted).toHaveLength(1)
  })
})
