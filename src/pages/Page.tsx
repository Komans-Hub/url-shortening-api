import { useEffect, type ReactNode } from 'react'

interface PageProps {
  title: string
  intro: string
  children: ReactNode
  section?: string
  parent?: string
}

export function Page({ title, intro, children, section = 'Shortly', parent = '/' }: PageProps) {
  useEffect(() => { document.title = title + ' | Shortly' }, [title])

  return (
    <div className="mt-10 bg-panel py-14 md:mt-16 md:py-20">
      <div className="wrap">
        <div className="mx-auto max-w-3xl text-center">
          <a href={parent} className="text-base font-bold text-link hover:underline">← {section}</a>
          <h1 className="mt-5 text-4xl leading-tight font-bold tracking-tight text-heading md:text-6xl">{title}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 md:text-lg">{intro}</p>
        </div>
        <div className="mt-10 md:mt-14">{children}</div>
      </div>
    </div>
  )
}

export function Card({ title, children }: { title: string, children: ReactNode }) {
  return (
    <section className="min-w-0 rounded-panel bg-surface p-6 text-base leading-7 wrap-anywhere sm:p-9">
      <h2 className="mb-3 text-2xl font-bold tracking-tight text-heading">{title}</h2>
      {children}
    </section>
  )
}

export function Start({ children = 'Get Started' }: { children?: ReactNode }) {
  return <a className="cta mt-7 text-center text-base" href="/#url">{children}</a>
}
