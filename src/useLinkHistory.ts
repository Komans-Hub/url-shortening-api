import { useEffect, useState } from 'react'
import { isShortLink, validateUrl } from './url'
import { FREE_LIMIT } from './plans'

export interface SavedLink {
  original: string
  short: string
  createdAt: string
  copies: number
}

function validLink(item: unknown): item is SavedLink {
  if (!item || typeof item !== 'object') return false
  const link = item as Partial<SavedLink>
  return typeof link.original === 'string' && !validateUrl(link.original)
    && isShortLink(link.short)
    && typeof link.createdAt === 'string' && Number.isFinite(Date.parse(link.createdAt))
    && typeof link.copies === 'number' && Number.isSafeInteger(link.copies) && link.copies >= 0
}

function readHistory(key: string): SavedLink[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
    if (Array.isArray(value)) return value.filter(validLink)
  } catch {
    // Blocked storage or malformed JSON shouldn't stop the shortener.
  }
  return []
}

function findLink(links: SavedLink[], original: string) {
  const href = new URL(original).href
  return links.find(link => new URL(link.original).href === href)
}

const key = 'shortly:history:v1'

export function useLinkHistory() {
  const [links, setLinks] = useState(() => readHistory(key))
  const [storageFailed, setStorageFailed] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(links))
      setStorageFailed(false)
    } catch {
      setStorageFailed(true)
    }
  }, [links])

  function add(original: string, short: string) {
    const item = { original: original.trim(), short, createdAt: new Date().toISOString(), copies: 0 }
    setLinks(previous => previous.length >= FREE_LIMIT || findLink(previous, original)
      ? previous
      : [item, ...previous])
  }

  function remove(original: string) {
    setLinks(previous => previous.filter(item => item.original !== original))
  }

  function recordCopy(original: string) {
    setLinks(previous => previous.map(item => item.original === original
      ? { ...item, copies: item.copies + 1 }
      : item))
  }

  return {
    links, storageFailed, atLimit: links.length >= FREE_LIMIT,
    find: (url: string) => findLink(links, url), add, remove, recordCopy,
  }
}
