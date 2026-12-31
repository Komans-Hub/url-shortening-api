import { lazy, Suspense, useEffect, useId, useState } from 'react'
import type { SavedLink } from '../useLinkHistory'

const QRCode = lazy(() => import('qrcode.react').then(module => ({ default: module.QRCodeSVG })))
const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' })

interface Props {
  link: SavedLink
  onCopy: () => void
  onDelete: () => void
}

export function LinkRow({ link, onCopy, onDelete }: Props) {
  const qrId = useId()
  const [showQR, setShowQR] = useState(false)
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  useEffect(() => {
    if (status !== 'copied') return
    const timer = setTimeout(() => setStatus('idle'), 2500)
    return () => clearTimeout(timer)
  }, [status])

  async function copy() {
    try {
      await navigator.clipboard.writeText(link.short)
      onCopy()
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <li className="rounded-card bg-surface px-4 pb-2 text-base md:px-6 md:pl-8 md:text-xl">
      <div className="grid items-center gap-3 md:grid-cols-[1fr_auto_auto] md:gap-6 md:pt-4">
        <p title={link.original} className="-mx-4 truncate border-b border-body/30 px-4 py-3 text-heading md:m-0 md:border-0 md:p-0">
          {link.original}
        </p>
        <a className="short-link break-all text-link hover:underline md:max-w-80" href={link.short}>
          {link.short}
        </a>
        <button type="button" className="action h-10 rounded-card text-base md:w-[6.5rem]"
          data-copied={status === 'copied'} onClick={copy}>
          {status === 'copied' ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <span role="status" className={status === 'failed' ? 'block pt-3 text-sm' : 'sr-only'}>
        {status === 'failed' && 'Clipboard unavailable. Select and copy the short link manually.'}
        {status === 'copied' && 'Copied ' + link.short}
      </span>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 text-[0.8125rem] leading-6">
        <p>
          Created <time dateTime={link.createdAt}>{dateFormat.format(new Date(link.createdAt))}</time>
          <span> · {link.copies} {link.copies === 1 ? 'copy' : 'copies'}</span>
        </p>
        <div className="flex items-center gap-5 font-bold">
          <button type="button" aria-expanded={showQR} aria-controls={qrId} className="min-h-10 text-link hover:underline" onClick={() => setShowQR(!showQR)}>
            {showQR ? 'Hide QR code' : 'QR code'}
          </button>
          <button type="button" className="min-h-10 hover:underline" onClick={onDelete}>
            Delete<span className="sr-only"> {link.short} from history</span>
          </button>
        </div>
      </div>
      <div id={qrId} hidden={!showQR} className="justify-items-center py-4">
        {showQR && (
          <Suspense fallback={<p role="status">Loading QR code…</p>}>
            <QRCode value={link.short} title={'QR code for ' + link.short} role="img" size={192} marginSize={4} />
          </Suspense>
        )}
      </div>
    </li>
  )
}
