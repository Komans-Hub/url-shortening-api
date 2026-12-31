import { Card, Page, Start } from './Page'

const guides = [
  { title: 'Blog', href: '/blog', icon: 'brand-recognition', text: 'Prepare a link for sharing and turn it into a QR code for print.' },
  { title: 'Developers', href: '/developers', icon: 'fully-customizable', text: 'See how Shortly sends a URL to is.gd and handles the reply.' },
  { title: 'Support', href: '/support', icon: 'detailed-records', text: 'Find help with a failed request, missing history or clipboard access.' },
]

export function Resources() {
  return (
    <Page title="Resources" intro="Guides for sharing links, building with is.gd and getting help.">
      <div className="grid gap-6 lg:grid-cols-3">
        {guides.map(guide => (
          <a className="group rounded-panel bg-surface p-8 hover:ring-2 hover:ring-link" key={guide.href} href={guide.href}>
            <span className="grid size-16 place-items-center rounded-full bg-purple">
              <img alt="" width="32" src={`/images/icon-${guide.icon}.svg`} />
            </span>
            <h2 className="mt-6 mb-3 text-2xl font-bold text-heading group-hover:text-link">{guide.title} →</h2>
            <p className="text-base leading-7">{guide.text}</p>
          </a>
        ))}
      </div>
    </Page>
  )
}

const parent = { section: 'Resources', parent: '/resources' }

export function Blog() {
  return (
    <Page {...parent} title="Shortly blog" intro="Practical ways to get a link ready for the people who will use it.">
      <div className="mx-auto grid max-w-3xl gap-6">
        <Card title="Check a link before sharing it">
          <p>Imagine you’re sharing an event invitation. Open the registration page in a private window first. If it asks you to sign in, your guests may see the same prompt. Look for the public invitation link.</p>
          <p className="mt-4">Check the address for personal details or access tokens before sending it to a shortener. Keep the parts that select the right event. After shortening, open the result and check the date, venue and registration form.</p>
          <Start>Shorten a link</Start>
        </Card>
        <Card title="Make a QR code for a printed flyer">
          <p>Choose <strong>QR code</strong> beside the saved link. Capture the entire square, including its white border. Keep that border clear of text and graphics when you place it on the flyer.</p>
          <p className="mt-4">Print a sample at its final size and scan it from the distance your readers will stand. Put the short URL underneath so people can type it if scanning fails.</p>
        </Card>
      </div>
    </Page>
  )
}

export function Developers() {
  return (
    <Page {...parent} title="Developers" intro="How a link travels from the Shortly form to is.gd and back.">
      <div className="mx-auto grid max-w-3xl gap-6">
        <Card title="Send a URL">
          <p>The form makes a POST request to <code>/api/shorten</code>. Our proxy validates the address and posts it to is.gd with <code>format=json</code>. Use URLSearchParams to preserve query parameters and fragments.</p>
          <pre tabIndex={0} className="my-6 overflow-x-auto rounded-card bg-night p-5 text-sm leading-6 whitespace-pre-wrap text-white"><code>{`const response = await fetch('/api/shorten', {
  method: 'POST',
  body: new URLSearchParams({
    url: 'https://example.com/event?day=2&room=4'
  })
})

if (!response.ok) throw new Error('Try again')
const { result_url } = await response.json()`}</code></pre>
          <a href="https://is.gd/apishorteningreference.php" className="font-bold text-link underline">Read the is.gd API documentation</a>
        </Card>
        <Card title="Handle the response">
          <p>The proxy reads <code>shorturl</code> from is.gd and returns the short address in <code>result_url</code>. Shortly validates it before saving the pair locally. The proxy returns 400 for invalid input, 429 for rate limiting, 502 for service errors or 504 for a timeout.</p>
          <p className="mt-4">On failure, keep the original URL in the form so the user can check it and retry.</p>
        </Card>
      </div>
    </Page>
  )
}

const questions = [
  ['What happens when I save 100 links?', 'Free history holds up to 100 links. You can still find, copy and display QR codes for saved links. Delete a link to make space before shortening another URL.'],
  ['Why is my link being rejected?', 'Start with http:// or https:// and include a complete domain. Remove spaces or encode them as %20. Copying the address from your browser usually helps.'],
  ['Why did the request time out?', 'Shortly depends on is.gd. Check your connection, wait a minute and choose Retry. If the service is unavailable, your existing links stay in this browser.'],
  ['Where did my saved links go?', 'Use the same site, browser and profile as before. Clearing site data or closing a private session can remove local history. We have no server copy to restore.'],
  ['Why can’t I copy a short link?', 'Open Shortly over HTTPS or localhost and check clipboard permissions. You can also select the short URL and copy it manually.'],
  ['Do copy counts show visits?', 'No. Each successful press of Copy in this browser adds one to the count. Opening a URL or scanning its QR code doesn’t change it.'],
  ['Can I remove a link?', 'Choose Delete beside the saved link. This removes its local record. The redirect may still work.'],
]

export function Support() {
  return (
    <Page {...parent} title="Support" intro="Answers to common questions about shortening and saving links.">
      <div className="mx-auto grid max-w-3xl gap-4">
        {questions.map(([question, answer]) => (
          <details className="rounded-panel bg-surface px-6" key={question}>
            <summary className="cursor-pointer py-5 font-bold text-heading hover:text-link">{question}</summary>
            <p className="pb-6 text-base leading-7">{answer}</p>
          </details>
        ))}
      </div>
    </Page>
  )
}
