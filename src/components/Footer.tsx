import type { CSSProperties } from 'react'

const groups = [
  { heading: 'Features', items: [['Link Shortening', '/#url'], ['Branded Links', '/#brand-recognition'], ['Analytics', '/#detailed-records']] },
  { heading: 'Resources', items: [['Blog', '/blog'], ['Developers', '/developers'], ['Support', '/support']] },
  { heading: 'Company', items: [['About', '/about'], ['Our Team', '/team'], ['Careers', '/careers'], ['Contact', '/contact']] },
]

export function Boost() {
  return (
    <section className="boost grid place-content-center justify-items-center gap-4 bg-purple px-4 text-center text-white lg:gap-7">
      <h2 className="section-title">Boost your links today</h2>
      <a href="/#url" className="cta">Get Started</a>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-night py-14 text-center text-white lg:py-[4.5rem] lg:text-left">
      <div className="wrap grid justify-items-center gap-11 lg:grid-cols-[2fr_1fr_1fr_1fr_auto] lg:justify-items-start lg:gap-0">
        <a href="/" aria-label="Shortly home"><img className="wordmark" src="/images/logo.svg" alt="Shortly" /></a>
        {groups.map(group => (
          <nav key={group.heading} aria-label={group.heading}>
            <h2 className="mb-[1.375rem] text-base font-bold">{group.heading}</h2>
            <ul className="grid gap-[0.625rem] text-[0.9375rem] leading-[1.4375rem] text-silver">
              {group.items.map(([name, href]) => (
                <li key={name}><a href={href} className="hover:text-cyan">{name}</a></li>
              ))}
            </ul>
          </nav>
        ))}
        <nav aria-label="Social media" className="flex gap-6">
          {['Facebook', 'Twitter', 'Pinterest', 'Instagram'].map(name => (
            <a key={name} aria-label={name} className="social size-6 hover:text-cyan"
              href={`https://www.${name.toLowerCase()}.com/`}
              style={{ '--icon': `url(/images/icon-${name.toLowerCase()}.svg)` } as CSSProperties} />
          ))}
        </nav>
      </div>
    </footer>
  )
}
