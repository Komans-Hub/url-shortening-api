import { Card, Page, Start } from './Page'

export function About() {
  return (
    <Page title="About Shortly" intro="Shortly is a link service built for the Frontend Mentor URL shortening challenge.">
      <div className="mx-auto grid max-w-3xl gap-6">
        <Card title="From a long URL to a shareable link">
          <p>A teacher sharing a reading list and a café owner printing a menu have something in common. Both need a link people can use without typing a long address. Shortly turns that address into a short link and a QR code.</p>
          <Start />
        </Card>
        <Card title="Where your data goes">
          <p>is.gd creates the redirect. Your browser keeps the link history and copy counts. Shortly doesn’t track people who follow your links.</p>
          <a className="mt-5 inline-block font-bold text-link underline" href="/team">Meet the team</a>
        </Card>
      </div>
    </Page>
  )
}

const team = [
  ['Amara Cole', 'Product design', 'Amara works on the small-screen layout and makes sure every control is easy to reach with a keyboard.'],
  ['Eli Park', 'Engineering', 'Eli looks after the is.gd integration and the local history that brings your links back after a refresh.'],
  ['Noor Ali', 'Customer support', 'Noor turns questions about sharing, QR codes and browser storage into practical guides.'],
]

export function Team() {
  return (
    <Page title="Our team" intro="Meet the three teammates behind Shortly.">
      <div className="grid gap-6 lg:grid-cols-3">
        {team.map(([name, role, description]) => (
          <Card key={name} title={name}>
            <p className="mb-4 font-bold text-link">{role}</p>
            <p>{description}</p>
          </Card>
        ))}
      </div>
    </Page>
  )
}

export function Careers() {
  return (
    <Page title="Careers" intro="Get to know how our team works.">
      <div className="mx-auto max-w-2xl">
        <Card title="No open positions">
          <p>Shortly is a demonstration project. We aren’t accepting applications or collecting résumés.</p>
          <p className="mt-4">Interested in the work? Try the same Frontend Mentor challenge. Start with a responsive layout, then test how the form works when the network goes offline.</p>
          <a className="mt-5 inline-block font-bold text-link underline" href="https://www.frontendmentor.io/challenges/url-shortening-api-landing-page-2ce3ob-G">Explore the challenge</a>
        </Card>
      </div>
    </Page>
  )
}
