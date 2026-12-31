import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it, vi } from 'vitest'
import { Header } from './Header'

afterEach(() => { delete document.documentElement.dataset.theme })

it('closes the mobile navigation on Escape and restores focus', async () => {
  const user = userEvent.setup()
  vi.stubGlobal('matchMedia', () => ({ addEventListener: vi.fn(), removeEventListener: vi.fn() }))
  render(<Header />)
  const toggle = screen.getByRole('button', { name: 'Toggle navigation' })
  await user.click(toggle)
  expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await user.tab()
  await user.keyboard('{Escape}')
  expect(toggle).toHaveAttribute('aria-expanded', 'false')
  expect(toggle).toHaveFocus()
})

it('persists an explicit theme choice', async () => {
  document.documentElement.dataset.theme = 'dark'
  const user = userEvent.setup()
  render(<Header />)
  const button = screen.getByRole('button', { name: 'Dark mode' })
  expect(button).toHaveAttribute('aria-pressed', 'true')
  await user.click(button)
  expect(localStorage.getItem('shortly:theme')).toBe('light')
  expect(document.documentElement.dataset.theme).toBe('light')
})
