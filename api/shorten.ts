import type { IncomingMessage, ServerResponse } from 'node:http'
import { validateUrl, isShortLink } from '../src/url.js'

type Request = IncomingMessage & { body?: unknown }

async function readUrl(req: Request) {
  // Vercel parses form bodies. Vite supplies the original Node request stream.
  if (req.body && typeof req.body === 'object' && 'url' in req.body) {
    return typeof req.body.url === 'string' ? req.body.url : ''
  }
  let raw = typeof req.body === 'string' ? req.body : ''
  if (!raw) {
    for await (const chunk of req) {
      raw += chunk
      if (raw.length > 65536) return ''
    }
  }
  return new URLSearchParams(raw).get('url') ?? ''
}

export default async function shorten(req: Request, res: ServerResponse) {
  function reply(status: number, data: object) {
    res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
    res.end(JSON.stringify(data))
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return reply(405, { error: 'POST required' })
  }

  try {
    const url = (await readUrl(req)).trim()
    if (validateUrl(url)) return reply(400, { error: 'Invalid URL' })
    const response = await fetch('https://is.gd/create.php', {
      method: 'POST',
      body: new URLSearchParams({ format: 'json', url }),
      signal: AbortSignal.timeout(10000),
      redirect: 'error',
    })
    if (response.status === 429) return reply(429, { error: 'Rate limit reached' })
    if (response.status !== 200) return reply(502, { error: 'Shortening failed' })

    // is.gd can return a JSON error with HTTP 200.
    const data = await response.json()
    if (data?.errorcode === 3) return reply(429, { error: 'Rate limit reached' })
    if (data?.errorcode === 1) return reply(400, { error: 'URL rejected' })
    const short = data?.shorturl
    if (data?.errorcode || !isShortLink(short) || !/^https:\/\/is\.gd\/[a-zA-Z0-9_]+$/.test(short)) {
      return reply(502, { error: 'Shortening failed' })
    }
    reply(200, { result_url: short })
  } catch (error) {
    const timedOut = error instanceof Error && error.name === 'TimeoutError'
    reply(timedOut ? 504 : 502, { error: 'Service unavailable' })
  }
}
