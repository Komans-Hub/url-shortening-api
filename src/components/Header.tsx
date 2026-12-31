import { useEffect, useRef, useState } from 'react'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return
    function closeOutside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    function closeOnResize() { setOpen(false) }
    const desktop = window.matchMedia('(min-width: 56rem)')
    desktop.addEventListener('change', closeOnResize)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      desktop.removeEventListener('change', closeOnResize)
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  return (
    <header ref={header} className="wrap pt-10 min-[56rem]:pt-12">
      <div className="relative flex h-[2.0625rem] items-center min-[56rem]:h-10">
        <a href="/" aria-label="Shortly home" onClick={() => setOpen(false)}>
          <img className="wordmark" src="/images/logo.svg" alt="Shortly" />
        </a>
        <div className="ml-auto min-[56rem]:absolute min-[56rem]:right-60">
          <ThemeToggle />
        </div>
        <button ref={toggle} type="button" aria-expanded={open} aria-controls="navigation"
          aria-label="Toggle navigation" onClick={() => setOpen(!open)}
          className="-mr-2 ml-2 grid size-10 place-items-center min-[56rem]:hidden">
          <svg width="24" height="21" viewBox="0 0 24 21" stroke="currentColor" strokeWidth="3" aria-hidden="true">
            <path d="M0 1.5H24M0 10.5H24M0 19.5H24"/>
          </svg>
        </button>
        <nav id="navigation" aria-label="Primary" onClick={() => setOpen(false)}
          className={`font-bold min-[56rem]:ml-11 min-[56rem]:flex min-[56rem]:flex-1 min-[56rem]:items-center min-[56rem]:gap-8 min-[56rem]:text-[0.9375rem] ${open ? 'mobile-menu' : 'hidden'}`}>
          <a className="hover:text-heading" href="/#features">Features</a>
          <a className="hover:text-heading" href="/pricing">Pricing</a>
          <a className="hover:text-heading" href="/resources">Resources</a>
          <div className="flex flex-col items-center gap-6 border-t border-white/25 pt-8 min-[56rem]:ml-auto min-[56rem]:flex-row min-[56rem]:gap-9 min-[56rem]:border-0 min-[56rem]:pt-0">
            <a className="hover:text-heading" href="/login">Login</a>
            <a className="action min-h-12 w-full rounded-full px-6 min-[56rem]:min-h-10 min-[56rem]:w-auto" href="/signup">Sign Up</a>
          </div>
        </nav>
      </div>
    </header>
  )
}
