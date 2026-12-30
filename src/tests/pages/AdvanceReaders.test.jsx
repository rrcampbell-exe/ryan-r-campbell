import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { AdvanceReaders } from '../../pages'
import ContextAndRouterProvider from '../test-utils'

beforeEach(() => vi.stubGlobal('fetch', vi.fn()))
afterEach(() => {
  window.history.replaceState(null, '', '/')
  vi.unstubAllGlobals()
})

function renderSignup(search = '') {
  window.history.replaceState(null, '', '/advance-readers' + search)
  render(<ContextAndRouterProvider><AdvanceReaders /></ContextAndRouterProvider>)
  return screen.getByRole('button', { name: 'Sign me up' })
}

const input = (name, value) => fireEvent.change(screen.getByLabelText(name), { target: { value } })
const permission = () => screen.getByRole('checkbox', { name: /Ryan R. Campbell may email me/ })
const details = () => {
  input('First name', ' Sam ')
  input('Email address', 'sam@example.org')
  fireEvent.click(permission())
}

test('keeps the offer digital, the referral optional and consent explicit', () => {
  const button = renderSignup('?book=unknown&email=spam&consent=true')
  const main = screen.getByRole('main')
  expect(main).toHaveTextContent('EPUB and PDF')
  expect(main).toHaveTextContent('Feedback and reviews are entirely optional')
  expect(main).toHaveTextContent('This won’t sign you up for my newsletter')
  expect(screen.getByRole('link', { name: 'Learn more about the books' })).toHaveAttribute('href', '/books#forthcoming')
  expect(permission()).not.toBeChecked()
  expect(screen.getByLabelText('Email address')).toHaveValue('')
  fireEvent.click(button)
  expect(screen.getByRole('alert')).toHaveTextContent('Choose one or both books')
  const first = screen.getAllByRole('checkbox')[0]
  expect(first).toHaveFocus()
  fireEvent.click(first)
  fireEvent.click(button)
  expect(screen.getByLabelText('First name')).toHaveFocus()
  input('First name', 'Sam')
  input('Email address', 'bad-address')
  fireEvent.click(button)
  expect(screen.getByLabelText('Email address')).toHaveFocus()
  input('Email address', 'sam@example.org')
  fireEvent.click(button)
  expect(permission()).toHaveFocus()
  expect(fetch).not.toHaveBeenCalled()
})

test('submits both titles with Other once, then personalizes the in-page confirmation', async () => {
  let resolve
  fetch.mockImplementation(() => new Promise(done => { resolve = done }))
  const button = renderSignup('?book=maieip')
  fireEvent.click(screen.getByRole('checkbox', { name: 'The Cosmically Conscious Corporation' }))
  details()
  input(/How did you hear/, 'Other')
  fireEvent.click(button)
  expect(screen.getByLabelText(/Where did you hear/)).toHaveFocus()
  input(/Where did you hear/, 'Book club')
  fireEvent.click(button)
  fireEvent.submit(button.form)
  expect(button).toBeDisabled()
  expect(fetch).toHaveBeenCalledTimes(1)
  const [url, options] = fetch.mock.calls[0]
  expect(url).toBe('/api/advance-readers')
  expect(options.method).toBe('POST')
  expect(JSON.parse(options.body)).toMatchObject({
    books: ['ccc', 'maieip'], firstName: 'Sam', email: 'sam@example.org', consent: true,
    source: 'Other', other: 'Book club',
  })
  resolve({ ok: true, json: async () => ({ ok: true }) })
  expect(await screen.findByRole('heading', { name: 'Thanks, Sam!' })).toHaveFocus()
  expect(screen.getAllByRole('listitem').filter(li => li.closest('main'))).toHaveLength(2)
  expect(screen.getByRole('main')).toHaveTextContent('a separate email')
  expect(window.location.search).toBe('?book=maieip')
})

test('retains entries after an unconfirmed signup and drops stale Other text on retry', async () => {
  fetch.mockResolvedValueOnce({ ok: true, json: async () => ({ ok: false }) })
    .mockResolvedValueOnce({ ok: true, json: async () => ({ ok: true }) })
  const button = renderSignup('?book=ccc')
  details()
  input(/How did you hear/, 'Other')
  input(/Where did you hear/, 'Book club')
  input(/How did you hear/, 'Substack')
  fireEvent.click(button)
  expect(await screen.findByRole('alert')).toHaveTextContent('couldn’t confirm')
  expect(screen.getByLabelText('Email address')).toHaveValue('sam@example.org')
  expect(screen.getByRole('link', { name: 'Open Google Forms' }).href).not.toContain('sam')
  expect(button).toBeEnabled()
  expect(JSON.parse(fetch.mock.calls[0][1].body)).not.toHaveProperty('other')
  fireEvent.click(button)
  await waitFor(() => expect(screen.getByRole('main')).toHaveTextContent('when the book is ready'))
  expect(screen.getByRole('main')).not.toHaveTextContent('Make AI Earn Its Place')
})
