import { describe, expect, it } from 'vitest'
import { validateUrl } from './url'

describe('URL validation', () => {
  it.each(['', '   '])('asks for a link for %j', value => {
    expect(validateUrl(value)).toBe('Please add a link')
  })

  it.each([
    'example.com', 'https://', 'http://nodomain', 'just some words',
    'javascript:alert(1)', 'https://bad..example', 'https://-bad.example',
    'https://bad example.com', 'https://example.com:99999', 'https:///example.com',
  ])('rejects %j before submission', value => {
    expect(validateUrl(value)).toBeTruthy()
  })

  it.each([
    'http://example.org', 'https://www.example.co.uk:8443/a/b?one=1&two=2#here',
    '  https://example.com/path%20with%20spaces  ', 'https://例え.テスト/',
  ])('accepts %j', value => {
    expect(validateUrl(value)).toBeNull()
  })
})
