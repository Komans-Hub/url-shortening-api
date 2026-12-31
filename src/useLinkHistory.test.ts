import { act, renderHook } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useLinkHistory } from './useLinkHistory'

const original = 'https://example.org'
const short = 'https://cleanuri.com/abc'

describe('local link history', () => {
  it('restores the newest first with copy counts and creation dates, and persists deletion', () => {
    const first = renderHook(() => useLinkHistory())
    act(() => first.result.current.add(original, short))
    const createdAt = first.result.current.links[0].createdAt
    expect(Date.parse(createdAt)).toBeGreaterThan(0)
    act(() => {
      first.result.current.recordCopy(original)
      first.result.current.add(original + '/two', short + '2')
    })
    first.unmount()
    const second = renderHook(() => useLinkHistory())
    expect(second.result.current.links[1]).toEqual({ original, short, createdAt, copies: 1 })
    act(() => second.result.current.remove(original))
    second.unmount()
    const third = renderHook(() => useLinkHistory())
    expect(third.result.current.links.map(item => item.original)).toEqual([original + '/two'])
  })

  it('detects equivalent URLs while preserving path case and query data', () => {
    const { result } = renderHook(() => useLinkHistory())
    act(() => {
      result.current.add(original, short)
      result.current.add('https://EXAMPLE.ORG:443/', short + '2')
      result.current.add(original + '/Page', short + '3')
    })
    expect(result.current.links).toHaveLength(2)
    expect(result.current.find('  https://EXAMPLE.org/ ')?.short).toBe(short)
    expect(result.current.find(original + '/page')).toBeUndefined()
    expect(result.current.find(original + '?a=1')).toBeUndefined()
  })

  it('ignores malformed storage and unsafe short links', () => {
    localStorage.setItem('shortly:history:v1', '{')
    const first = renderHook(() => useLinkHistory())
    expect(first.result.current.links).toEqual([])
    first.unmount()
    localStorage.setItem('shortly:history:v1', JSON.stringify([
      { original, short: 'javascript:alert(1)', copies: 0, createdAt: new Date().toISOString() },
    ]))
    expect(renderHook(() => useLinkHistory()).result.current.links).toEqual([])
  })

  it('keeps working in memory when storage fails', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw Error('quota') })
    const { result } = renderHook(() => useLinkHistory())
    act(() => result.current.add(original, short))
    expect(result.current.storageFailed).toBe(true)
    expect(result.current.links).toHaveLength(1)
  })

  it('preserves all existing data even when an older history exceeds the Free cap', () => {
    const saved = Array.from({ length: 101 }, (_, index) => ({
      original: original + '/' + index, short: short + index, copies: 0, createdAt: new Date().toISOString(),
    }))
    localStorage.setItem('shortly:history:v1', JSON.stringify(saved))
    const { result } = renderHook(() => useLinkHistory())
    expect(result.current.atLimit).toBe(true)
    act(() => result.current.add(original, short))
    expect(result.current.links).toEqual(saved)
  })
})
