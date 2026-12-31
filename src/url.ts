const invalid = 'Enter a full URL, like https://example.com'

export function validateUrl(input: string): string | null {
  const value = input.trim()
  if (!value) return 'Please add a link'
  if (!/^https?:\/\/[^/]/i.test(value) || /[\s\\]/.test(value)) return invalid

  try {
    const { hostname } = new URL(value)
    if (hostname.startsWith('[')) return null // URL already checked the IPv6 address
    const domain = hostname.replace(/\.$/, '')
    const labels = domain.split('.')
    if (domain.length > 253 || labels.length < 2 || labels.some(label =>
      !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label)
    )) return invalid
    return null
  } catch {
    return invalid
  }
}

export function isShortLink(value: unknown): value is string {
  return typeof value === 'string' && value.length <= 512 && validateUrl(value) === null
}
