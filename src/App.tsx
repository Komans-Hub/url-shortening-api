import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Shortener } from './components/Shortener'
import { Features } from './components/Features'
import { Boost, Footer } from './components/Footer'
import { lazy, Suspense, useLayoutEffect } from 'react'

const SecondaryPage = lazy(() => import('./pages/SecondaryPage'))

function Home() {
  // On a full page load, the browser can look for the fragment before React mounts.
  useLayoutEffect(() => {
    if (!location.hash) return
    const target = document.getElementById(location.hash.slice(1))
    target?.scrollIntoView()
    target?.focus({ preventScroll: true })
  }, [])

  return (
    <>
      <Hero />
      <div className="bg-panel">
        <Shortener />
        <Features />
      </div>
      <Boost />
    </>
  )
}

export default function App() {
  return (
    <>
      <a className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-surface focus:p-3" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        {location.pathname === '/' ? <Home /> : (
          <Suspense fallback={<p className="wrap py-20" role="status">Loading page…</p>}>
            <SecondaryPage />
          </Suspense>
        )}
      </main>
      <Footer />
    </>
  )
}
