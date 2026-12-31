import type { RefObject } from 'react'
import type { SavedLink } from '../useLinkHistory'
import { LinkRow } from './LinkRow'

interface Props {
  list: RefObject<HTMLUListElement | null>
  links: SavedLink[]
  remove: (original: string) => void
  recordCopy: (original: string) => void
}

export function LinkHistory({ list, links, remove, recordCopy }: Props) {
  if (!links.length) return null

  function deleteRow(index: number) {
    const rows = list.current?.children
    const adjacent = rows?.[index + 1] ?? rows?.[index - 1]
    const nextFocus = adjacent?.querySelector('a') ?? document.getElementById('url')
    remove(links[index].original)
    nextFocus?.focus()
  }

  return (
    <ul ref={list} aria-label="Saved links" className="mt-6 grid gap-6 md:gap-4">
      {links.map((link, index) => (
        <LinkRow key={link.original} link={link} onCopy={() => recordCopy(link.original)}
          onDelete={() => deleteRow(index)} />
      ))}
    </ul>
  )
}
