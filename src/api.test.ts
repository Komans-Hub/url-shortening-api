import { afterEach, describe, expect, it, vi } from 'vitest'
import { shortenUrl } from './api'

const original = 'https://example.com/page?q=hello%20world&filter=2#end'
const short = 'https://is.gd/abc123'

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe('shortening client', () => {
  it('submits a single URL-encoded field preserving query parameters and fragments', async () => {
    const request = vi.fn().mockResolvedValue(Response.json({ result_url: short }))
    vi.stubGlobal('fetch', request)
    await expect(shortenUrl(original)).resolves.toBe(short)
    const options = request.mock.calls[0][1]
    expect(options.method).toBe('POST')
    expect([...new URLSearchParams(options.body)]).toEqual([['url', original]])
  })

  it.each([
    new Response('Service unavailable', { status: 523 }),
    new Response('Invalid JSON'),
    Response.json({ error: 'internal details' }),
    Response.json({ result_url: 'javascript:alert(1)' }),
  ])('handles an unavailable or invalid response', async response => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(response))
    await expect(shortenUrl(original)).rejects.toThrow(/try again/i)
  })

  it('handles a broken connection', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Network error')))
    await expect(shortenUrl(original)).rejects.toThrow(/try again/i)
  })

  it.each([
    [502, /temporarily unavailable/i],
    [523, /temporarily unavailable/i],
    [504, /timed out/i],
    [400, /check the address/i],
    [429, /wait a minute/i],
  ] as const)('provides a retry message for HTTP %i', async (status, message) => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('upstream details', { status })))
    await expect(shortenUrl(original)).rejects.toThrow(message)
  })

  it('aborts a stalled request and offers a retry', async () => {
    vi.useFakeTimers()
    vi.stubGlobal('fetch', vi.fn((_url, { signal }) => new Promise((_resolve, reject) => {
      signal.addEventListener('abort', () => reject(signal.reason))
    })))
    const check = expect(shortenUrl(original)).rejects.toThrow(/timed out/i)
    await vi.runAllTimersAsync()
    await check
  })
})
