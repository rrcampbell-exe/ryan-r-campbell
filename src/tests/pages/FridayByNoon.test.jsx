import { afterEach, beforeAll, expect, test, vi } from 'vitest'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import ReactDOM from 'react-dom/client'

let app
beforeAll(async () => {
  const root = vi.spyOn(ReactDOM, 'createRoot').mockReturnValue({
    render(element) { app = element },
  })
  await import('../../main')
  root.mockRestore()
})
afterEach(() => window.history.replaceState(null, '', '/'))

const book = '/books/make-ai-earn-its-place'
const file = () => within(screen.getByRole('article'))
const click = (role, name) => fireEvent.click(file().getByRole(role, { name }))

async function openJob(hash = '') {
  window.history.replaceState(null, '', '/maieip' + hash)
  render(app)
  await screen.findByRole('heading', { level: 1, name: 'Friday by Noon' })
}

test('opens the exercise from the MAIEIP book and links back', async () => {
  window.history.replaceState(null, '', book)
  render(app)
  fireEvent.click(screen.getByRole('link', { name: /Friday by Noon/ }))
  expect(window.location.pathname).toBe('/maieip')
  expect(await screen.findByText(/I’ve got Bay View Bindery on the line/)).toBeInTheDocument()
  expect(document.title).toBe('Friday by Noon | Make AI Earn Its Place | Ryan R. Campbell')
  expect(document.querySelector('meta[property="og:url"]')).toHaveAttribute('content', 'https://www.ryanrcampbell.com/maieip')
  fireEvent.click(screen.getByRole('link', { name: 'Make AI Earn Its Place' }))
  expect(screen.getByRole('heading', { level: 1, name: 'Make AI Earn Its Place' })).toBeInTheDocument()
})

test('each excerpt matches the original, but only reading the notes uncovers the constraint', async () => {
  await openJob()
  const statements = file().getAllByRole('button', { expanded: false })
  expect(statements).toHaveLength(3)
  const excerpts = [/both free all morning/, /loading dock for us/, /make the first test cut/]
  const quotes = statements.map((button, i) => {
    fireEvent.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    return file().getByText(excerpts[i]).textContent
  })
  expect(file().queryByText(/freight elevator/)).not.toBeInTheDocument()
  click('link', 'Meeting notes')
  expect(file().getByRole('link', { name: 'Meeting notes' })).toHaveAttribute('aria-current', 'page')
  expect(file().getAllByRole('listitem')).toHaveLength(6)
  quotes.forEach(text => expect(file().getByText(text)).toBeInTheDocument())
  expect(file().getByText(/movers have the freight elevator/)).toBeInTheDocument()
  click('link', 'Back to summary')
  expect(file().getAllByRole('button', { expanded: true })).toHaveLength(3)
  click('button', /Luis and Rae/)
  expect(file().queryByText(excerpts[0])).not.toBeInTheDocument()
})

test('follows a confirmation through Friday, the missing line, the workplace practice and restart', async () => {
  await openJob()
  click('button', /Luis and Rae/)
  click('link', 'Reply to Dana')
  await waitFor(() => expect(file().getByRole('heading', { name: 'Can we promise noon?' })).toHaveFocus())
  click('button', /^Yes/)
  expect(file().getByText(/Marta gave up her slot/)).toBeInTheDocument()
  click('link', /Compare the summary/)
  expect(file().getByRole('heading', { name: 'What the Summary Leaves Out' })).toBeInTheDocument()
  expect(file().getAllByRole('listitem')[2]).toHaveTextContent(/Missing from the summary.*4:11.*freight elevator/)
  expect(file().getByText(/first test cut at one/)).toBeInTheDocument()
  click('link', 'Make the return trip')
  expect(file().getByText(/Set the summary aside/)).toBeInTheDocument()
  expect(file().getByRole('link', { name: /Another Thursday/ })).toHaveAttribute('href', '/ccc#thursdays')
  click('link', /Start over/)
  expect(file().getAllByRole('button', { expanded: false })).toHaveLength(3)
})

test.each([
  ['4:02', /move the wedding/],
  ['4:05', /They’re free/],
  ['4:08', /off the truck at eight/],
  ['4:11', /Good catch/],
  ['4:14', /I read right past that/],
  ['4:16', /I’m glad you stopped me/],
])('gives a specific reply when the reader flags the %s note', async (time, reply) => {
  await openJob('#notes')
  click('link', 'Reply to Dana')
  click('button', /Hold on/)
  click('button', new RegExp(time))
  expect(file().getByText(reply)).toBeInTheDocument()
  expect(file().getByText(/You asked Dana to wait/)).toBeInTheDocument()
  click('link', /Try another reply/)
  click('button', /Hold on/)
  click('button', /4:11/)
  click('link', /Compare the summary/)
  expect(file().getByText(/All three statements/)).toBeInTheDocument()
})

test('a shared follow-up without the decision starts with the file instead of revealing the ending', async () => {
  await openJob('#follow-up')
  expect(file().getByRole('link', { name: 'AI summary' })).toHaveAttribute('aria-current', 'page')
  expect(file().queryByText(/elevator/)).not.toBeInTheDocument()
})
