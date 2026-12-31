import { Card, Page, Start } from './Page'

export function Account({ signup }: { signup: boolean }) {
  return (
    <Page title={signup ? 'Sign up' : 'Login'} intro={signup
      ? 'Shortly is open to guests. You can start shortening links without sharing your name or email.'
      : 'Your saved links are already available in the browser where you created them.'}>
      <div className="mx-auto max-w-2xl text-center">
        <Card title={signup ? 'Start with a free guest session' : 'Continue as a guest'}>
          <p>{signup
            ? 'Account registration isn’t available yet. As a guest, you can save short links, generate QR codes and see how often you copy each link.'
            : 'Sign-in isn’t available yet. Use the same browser and device to see your history. Anyone with access to that browser profile can also see those links.'}</p>
          <p className="mt-4">Clearing site data removes saved links. Copy anything important before switching devices.</p>
          <Start>Continue without an account</Start>
        </Card>
      </div>
    </Page>
  )
}
