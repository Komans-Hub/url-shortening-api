import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Shortener } from './Shortener'

const original = 'https://example.org'
const short = 'https://is.gd/abc123'

function setup() {
  const user = userEvent.setup()
  const request = vi.fn().mockImplementation(async () => Response.json({ result_url: short }))
  vi.stubGlobal('fetch', request)
  render(<Shortener />)
  const input = screen.getByRole('textbox', { name: /link to shorten/i })
  const submit = screen.getByRole('button', { name: 'Shorten It!' })
  return { user, request, input, submit }
}

describe('shortening and copying links', () => {
  it('focuses the invalid input and never sends invalid data', async () => {
    const { user, request, input, submit } = setup()
    await user.click(submit)
    expect(input).toHaveFocus()
    expect(input).toHaveAccessibleDescription('Please add a link')
    await user.type(input, 'example')
    await user.click(submit)
    expect(input).toHaveFocus()
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(request).not.toHaveBeenCalled()
  })

  it('announces a new result and focuses the saved link on duplicate submission', async () => {
    const { user, request, input } = setup()
    await user.type(input, original + '{Enter}')
    expect(await screen.findByText(/New short link created/)).toHaveAttribute('role', 'status')
    await user.type(input, original + '/{Enter}')
    expect(screen.getByText(/already saved/i)).toBeVisible()
    expect(screen.getByRole('link')).toHaveFocus()
    expect(request).toHaveBeenCalledTimes(1)
    expect(screen.getAllByRole('listitem')).toHaveLength(1)
  })

  it('copies with the keyboard, updating only the selected row, and deletes it', async () => {
    const { user, input, request } = setup()
    await user.type(input, original + '{Enter}')
    request.mockResolvedValueOnce(Response.json({ result_url: short + '2' }))
    await user.type(input, original + '/two{Enter}')
    const [newest, oldest] = screen.getAllByRole('listitem')
    within(oldest).getByRole('button', { name: 'Copy' }).focus()
    await user.keyboard('{Enter}')
    expect(await navigator.clipboard.readText()).toBe(short)
    expect(within(oldest).getByText('Copied!')).toBeVisible()
    expect(within(oldest).getByText(/1 copy/)).toBeVisible()
    expect(within(newest).getByText('Copy')).toBeVisible()
    expect(within(newest).getByText(/0 copies/)).toBeVisible()
    within(oldest).getByRole('button', { name: /Delete/ }).focus()
    await user.keyboard(' ')
    expect(screen.getByRole('link')).toHaveFocus()
    expect(screen.getAllByRole('listitem')).toHaveLength(1)
  })

  it('reports clipboard denial without counting the copy', async () => {
    const { user, input } = setup()
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('denied'))
    await user.type(input, original + '{Enter}')
    await user.click(screen.getByText('Copy'))
    expect(screen.getByText(/clipboard unavailable/i)).toBeVisible()
    expect(screen.getByText(/0 copies/)).toBeVisible()
  })

  it('renders a QR code only while the link is expanded', async () => {
    const { user, input } = setup()
    await user.type(input, original + '{Enter}')
    const button = await screen.findByRole('button', { name: 'QR code' })
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(await screen.findByRole('img', { name: 'QR code for ' + short })).toBeVisible()
    await user.click(button)
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('blocks new requests at 100 links, allows duplicates and resumes after deletion', async () => {
    const saved = Array.from({ length: 100 }, (_, index) => ({
      original: original + '/' + index, short: short + index, copies: 0, createdAt: new Date().toISOString(),
    }))
    localStorage.setItem('shortly:history:v1', JSON.stringify(saved))
    const { user, request, input } = setup()
    await user.type(input, original + '/new{Enter}')
    expect(screen.getByText(/Free limit of 100/)).toHaveFocus()
    expect(document.querySelectorAll('li')).toHaveLength(100)
    await user.clear(input)
    await user.type(input, original + '/0{Enter}')
    expect(screen.getByText(short + '0')).toHaveFocus()
    expect(request).not.toHaveBeenCalled()
    await user.click(screen.getAllByText('Delete')[0])
    expect(screen.queryByText(/Free limit of 100/)).not.toBeInTheDocument()
    await user.clear(input)
    await user.type(input, original + '/new{Enter}')
    expect(request).toHaveBeenCalledTimes(1)
    expect(screen.getByText(original + '/new')).toBeVisible()
    expect(document.querySelectorAll('li')).toHaveLength(100)
  }, 20000)

  it('retains input on failure and retries without duplicate in-flight requests', async () => {
    const { user, input, submit, request } = setup()
    let resolve!: (response: Response) => void
    request.mockReturnValueOnce(new Promise<Response>(done => { resolve = done }))
    await user.type(input, original + '{Enter}')
    expect(submit).toHaveTextContent('Shortening…')
    await user.click(submit)
    expect(request).toHaveBeenCalledTimes(1)
    resolve(new Response('unavailable', { status: 502 }))
    const retry = await screen.findByText('Retry')
    expect(input).toHaveValue(original)
    await user.click(retry)
    expect(await screen.findByRole('link')).toHaveTextContent(short)
  })
})
