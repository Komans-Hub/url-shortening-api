import { Card, Page } from './Page'

export function Contact() {
  return (
    <Page title="Contact" intro="This demo has no live support inbox.">
      <div className="mx-auto grid max-w-2xl gap-6">
        <Card title="Contact the team">
          <p className="mb-3 text-xl font-bold text-link">ayoolaorisasona@gmail.com</p>
        </Card>
        <Card title="Need help with a link?">
          <p>Find answers about shortening errors, copying links and recovering browser history.</p>
          <a href="/support" className="mt-5 inline-block font-bold text-link underline">Read the support FAQ</a>
        </Card>
      </div>
    </Page>
  )
}
