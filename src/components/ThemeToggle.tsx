import { useEffect, useState } from 'react'

export function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')

  useEffect(() => {
    const preference = window.matchMedia?.('(prefers-color-scheme: dark)')
    function sync(event: MediaQueryListEvent) {
      try {
        if (localStorage.getItem('shortly:theme')) return
      } catch { return }
      document.documentElement.dataset.theme = event.matches ? 'dark' : 'light'
      setDark(event.matches)
    }
    preference?.addEventListener('change', sync)
    return () => preference?.removeEventListener('change', sync)
  }, [])

  function toggle() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    setDark(!dark)
    try {
      localStorage.setItem('shortly:theme', theme)
    } catch { /* The theme still works for this page view. */ }
  }

  return (
    <button type="button" className="grid size-10 place-items-center rounded-full hover:bg-panel hover:text-link"
      aria-label="Dark mode" title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={dark} onClick={toggle}>
      <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {dark ? <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </> : <path d="M21 13a9 9 0 0 1-10-10 9 9 0 1 0 10 10Z" />}
      </svg>
    </button>
  )
}
