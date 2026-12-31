import { Readable } from 'node:stream'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { describe, expect, it, vi } from 'vitest'
import shorten from '../api/shorten'

const url = 'https://example.com/?foo=1&bar=2#fragment'
const short = 'https://is.gd/abc123'

async function invoke(body: unknown, method = 'POST') {
  const stream = Readable.from(typeof body === 'string' ? [body] : [])
  const req = Object.assign(stream, { method, body: typeof body === 'string' ? undefined : body })
  const res = { writeHead: vi.fn(), setHeader: vi.fn(), end: vi.fn() }
  await shorten(req as unknown as IncomingMessage, res as unknown as ServerResponse)
  return { status: res.writeHead.mock.calls[0][0], data: JSON.parse(res.end.mock.calls[0][0]) }
}

describe('is.gd proxy', () => {
  it.each([{ url }, new URLSearchParams({ url }).toString()])('forwards one URL from a parsed or streaming form', async body => {
    const request = vi.fn().mockResolvedValue(Response.json({ shorturl: short }))
    vi.stubGlobal('fetch', request)
    expect(await invoke(body)).toEqual({ status: 200, data: { result_url: short } })
    const [endpoint, options] = request.mock.calls[0]
    expect(request).toHaveBeenCalledTimes(1)
    expect(endpoint).toBe('https://is.gd/create.php')
    expect(options.method).toBe('POST')
    expect(Object.fromEntries(options.body)).toEqual({ format: 'json', url })
  })

  it.each([
    [{ errorcode: 1 }, 400],
    [{ errorcode: 3 }, 429],
    [{ errorcode: 4 }, 502],
    [{ shorturl: 'https://is.gd.example.com/test' }, 502],
    [{ shorturl: 'javascript:alert(1)' }, 502],
    [{ result_url: short }, 502],
  ] as const)('handles provider error or malformed reply %j', async (data, status) => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json(data)))
    expect((await invoke({ url })).status).toBe(status)
  })

  it('rejects unsupported methods and invalid links without an outbound request', async () => {
    const request = vi.fn()
    vi.stubGlobal('fetch', request)
    expect((await invoke('', 'GET')).status).toBe(405)
    expect((await invoke({ url: 'invalid' })).status).toBe(400)
    expect(request).not.toHaveBeenCalled()
  })

  it('does not forward raw upstream errors', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('unreachable', { status: 523 })))
    expect(await invoke({ url })).toEqual({ status: 502, data: { error: 'Shortening failed' } })
  })
})
