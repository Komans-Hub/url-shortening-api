import { Page, Start } from './Page'
import { FREE_LIMIT, PRO_LIMIT } from '../plans'

export function Pricing() {
  return (
    <Page title="Pricing" intro="Start for free. We’re planning a Pro option for people who need more room for saved links.">
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        <section className="rounded-panel bg-surface p-7 sm:p-10">
          <h2 className="mb-3 text-3xl font-bold text-heading">Free</h2>
          <p className="font-bold text-link">Available now</p>
          <ul className="mt-7 grid list-disc gap-3 pl-5 text-base leading-7">
            <li>Up to <strong>{FREE_LIMIT} saved links</strong> in this browser</li>
            <li>Short links through is.gd</li>
            <li>Copy buttons and QR codes</li>
            <li>Creation dates and copy counts</li>
          </ul>
          <Start />
        </section>
        <section className="rounded-panel bg-purple p-7 text-white sm:p-10">
          <h2 className="mb-3 text-3xl font-bold">Pro</h2>
          <p className="font-bold text-cyan">Coming soon</p>
          <ul className="mt-7 grid list-disc gap-3 pl-5 text-base leading-7">
            <li>Everything in Free</li>
            <li>Up to <strong>{PRO_LIMIT.toLocaleString('en-US')} saved links</strong></li>
          </ul>
          <p className="mt-8 text-base leading-7">Pro is still in planning. Pricing and checkout aren’t available yet.</p>
        </section>
      </div>
      <p className="mx-auto mt-8 max-w-2xl text-center text-base leading-7">
        When you reach the Free limit, you choose which link to delete before saving another.
        Available browser storage may limit how much you can save.
      </p>
    </Page>
  )
}
