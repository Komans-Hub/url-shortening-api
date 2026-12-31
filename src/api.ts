import { isShortLink } from './url'

export async function shortenUrl(url: string): Promise<string> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 12000)
  let status = 0
  try {
    const response = await fetch('/api/shorten', {
      method: 'POST',
      body: new URLSearchParams({ url }),
      signal: controller.signal,
    })
    status = response.status
    if (response.status === 200) {
      const data = await response.json()
      if (isShortLink(data?.result_url)) return data.result_url
    }
  } catch {
    if (controller.signal.aborted) status = 504
  } finally {
    clearTimeout(timer)
  }
  if (status === 504) throw new Error('The shortening service timed out. Please try again.')
  if (status === 400) throw new Error('is.gd couldn’t accept this URL. Check the address and try again.')
  if (status === 429) throw new Error('Too many requests. Please wait a minute and try again.')
  if (status >= 500) throw new Error('Link shortening is temporarily unavailable. Please try again later.')
  throw new Error('Couldn’t shorten this link. Please try again.')
}
