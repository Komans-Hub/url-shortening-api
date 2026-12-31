import { Account } from './Account'
import { Pricing } from './Pricing'
import { Contact } from './Contact'
import { About, Careers, Team } from './Company'
import { Blog, Developers, Resources, Support } from './Resources'
import { Card, Page, Start } from './Page'

export default function SecondaryPage() {
  switch (location.pathname.replace(/\/$/, '')) {
    case '/pricing': return <Pricing />
    case '/contact': return <Contact />
    case '/login': return <Account signup={false} />
    case '/signup': return <Account signup />
    case '/resources': return <Resources />
    case '/blog': return <Blog />
    case '/developers': return <Developers />
    case '/support': return <Support />
    case '/about': return <About />
    case '/team': return <Team />
    case '/careers': return <Careers />
    default: return (
      <Page title="Page not found" intro="We couldn’t find the page you requested.">
        <div className="mx-auto max-w-xl text-center">
          <Card title="Back to Shortly"><Start /></Card>
        </div>
      </Page>
    )
  }
}
