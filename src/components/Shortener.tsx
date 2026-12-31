import { useRef, useState, type FormEvent } from 'react'
import { shortenUrl } from '../api'
import { useLinkHistory } from '../useLinkHistory'
import { validateUrl } from '../url'
import { LinkHistory } from './LinkHistory'
import { FREE_LIMIT } from '../plans'

export function Shortener() {
  const history = useLinkHistory()
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const limitNotice = useRef<HTMLParagraphElement>(null)
  const [error, setError] = useState('')
  const [failure, setFailure] = useState('')
  const [message, setMessage] = useState('')
  const [duplicate, setDuplicate] = useState('')
  const [pending, setPending] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    const url = input.current?.value.trim() ?? ''
    setFailure('')
    setMessage('')
    setDuplicate('')
    const problem = validateUrl(url)
    if (problem) {
      setError(problem)
      input.current?.focus()
      return
    }
    const existing = history.find(url)
    if (existing) {
      setDuplicate('Already saved. Your short link is ' + existing.short)
      const index = history.links.indexOf(existing)
      list.current?.children[index]?.querySelector('a')?.focus()
      return
    }
    if (history.atLimit) {
      limitNotice.current?.focus()
      return
    }

    setPending(true)
    try {
      const short = await shortenUrl(url)
      history.add(url, short)
      if (input.current) input.current.value = ''
      setMessage('New short link created. ' + short)
    } catch (issue) {
      setFailure(issue instanceof Error ? issue.message : 'Please try again.')
    } finally {
      setPending(false)
    }
  }

  return (
    <section aria-label="Link shortener" className="bg-[linear-gradient(to_bottom,var(--color-surface)_0_5rem,transparent_5rem)] md:bg-[linear-gradient(to_bottom,var(--color-surface)_0_5.25rem,transparent_5.25rem)]">
      <div className="wrap">
        <form className="shorten-form grid items-start gap-4 rounded-panel bg-purple p-6 md:grid-cols-[1fr_auto] md:gap-6 md:px-[5.75%] md:py-[3.25rem]"
          onSubmit={submit} noValidate>
          <div className="relative min-w-0">
            <label className="sr-only" htmlFor="url">Link to shorten</label>
            <input ref={input} id="url" type="url" inputMode="url" required autoComplete="url" spellCheck={false}
              placeholder="Shorten a link here..." readOnly={pending}
              aria-invalid={!!error} aria-describedby={error ? 'url-error' : undefined}
              onChange={() => {
                setError('')
                setFailure('')
                setMessage('')
                setDuplicate('')
              }}
              className="h-12 w-full scroll-mt-28 rounded-card bg-white px-4 text-base text-ink placeholder:text-muted aria-invalid:ring-3 aria-invalid:ring-inset aria-invalid:ring-error md:h-16 md:rounded-panel md:px-8 md:text-xl" />
            <p id="url-error" role="alert" className="mt-1.5 text-xs leading-4 text-warning italic empty:hidden md:absolute md:mt-2 md:text-base">{error}</p>
          </div>
          <button type="submit" aria-disabled={pending}
            className="action h-12 rounded-card md:h-16 md:w-[11.75rem] md:rounded-panel md:text-xl">
            {pending ? 'Shortening…' : 'Shorten It!'}
          </button>
        </form>
        <div role="alert" className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-card bg-surface px-5 py-3 text-base empty:hidden">
          {failure && <>
            <p>{failure}</p>
            <button className="text-link font-bold underline" onClick={() => {
              input.current?.focus()
              input.current?.form?.requestSubmit()
            }}>Retry</button>
          </>}
        </div>
        <p role="status" className={duplicate ? 'mt-4 break-words text-base' : 'sr-only'}>
          {pending ? 'Shortening link…' : duplicate || message}
        </p>
        {history.atLimit && (
          <p ref={limitNotice} tabIndex={-1} role="status" className="mt-4 rounded-card bg-surface p-4 text-base">
            You’ve reached the Free limit of {FREE_LIMIT} saved links. Delete a link below to make room for a new one.
          </p>
        )}
        {history.storageFailed && <p role="alert" className="mt-4 text-base">Browser storage is unavailable. Changes may be lost on refresh.</p>}
        <LinkHistory list={list} links={history.links} remove={original => {
          history.remove(original)
          setDuplicate('')
          setMessage('Link removed from this browser.')
        }} recordCopy={history.recordCopy} />
      </div>
    </section>
  )
}
