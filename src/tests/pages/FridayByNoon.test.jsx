import { afterEach, beforeAll, expect, test, vi } from 'vitest'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import ReactDOM from 'react-dom/client'
import vercel from '../../../vercel.json'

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
const question = 'How carefully do you check AI’s work?'
const file = () => within(screen.getByRole('article'))
const click = (role, name) => fireEvent.click(file().getByRole(role, { name }))
const heading = name => file().getByRole('heading', { level: 1, name })

async function openJob(hash = '') {
  window.history.replaceState(null, '', '/earnit' + hash)
  render(app)
  await screen.findByRole('article')
}

function begin() {
  click('link', 'Begin the exercise')
  click('link', 'Review the AI summary')
}

test('the book opens a self-contained invitation with one action and no advance spoilers', async () => {
  window.history.replaceState(null, '', book)
  render(app)
  const exercise = screen.getByRole('link', { name: question + ' →' })
  expect(exercise).toHaveAttribute('href', '/earnit')
  fireEvent.click(exercise)
  expect(window.location.pathname).toBe('/earnit')
  await screen.findByRole('heading', { name: question })
  expect(document.title).toBe(question + ' | Make AI Earn Its Place | Ryan R. Campbell')
  expect(document.querySelector('meta[property="og:url"]')).toHaveAttribute('content', 'https://www.ryanrcampbell.com/earnit')
  expect(file().getByText(/About 3 minutes/)).toBeInTheDocument()
  expect(file().getByRole('link')).toHaveAccessibleName('Begin the exercise')
  expect(file().queryByRole('button')).toBeNull()
  expect(screen.getByRole('article')).not.toHaveTextContent(/Fourth Company|Friday by Noon|Dana|elevator|automation bias/i)
})

test('permanently redirects the original exercise address on Vercel', () => {
  expect(vercel.redirects).toContainEqual({ source: '/maieip', destination: '/earnit', permanent: true })
})

test.each([
  ['/maieip', '/earnit', question],
  ['/maieip?utm_source=podcast#assignment', '/earnit?utm_source=podcast#assignment', 'Friday by Noon'],
  ['/maieip/#notes', '/earnit#notes', 'Meeting notes'],
])('replaces %s in browser history and preserves the requested step', async (oldPath, newPath, name) => {
  window.history.replaceState(null, '', oldPath)
  const length = window.history.length
  render(app)
  await screen.findByRole('heading', { level: 1, name })
  expect(window.location.pathname + window.location.search + window.location.hash).toBe(newPath)
  expect(window.history.length).toBe(length)
  expect(document.querySelector('meta[property="og:url"]')).toHaveAttribute('content', 'https://www.ryanrcampbell.com/earnit')
})

test('introduces the role and deadline before opening the summary, moving focus at each step', async () => {
  await openJob()
  click('link', 'Begin the exercise')
  await waitFor(() => expect(heading('Friday by Noon')).toHaveFocus())
  expect(heading('Friday by Noon').childElementCount).toBe(0)
  expect(file().getByText('Step 1 of 3')).toBeInTheDocument()
  expect(file().getByText(/You lead the installation crew at The Fourth Company/)).toBeInTheDocument()
  expect(file().getByText(/Can I promise her/)).toBeInTheDocument()
  expect(file().getByRole('link')).toHaveAccessibleName('Review the AI summary')
  expect(file().queryByRole('button')).toBeNull()
  click('link', 'Review the AI summary')
  await waitFor(() => expect(heading('AI summary')).toHaveFocus())
  expect(file().getByText('Step 2 of 3')).toBeInTheDocument()
  expect(file().getByRole('button', { name: /^Yes/ })).toBeEnabled()
  expect(file().getByRole('button', { name: /^Hold off/ })).toBeEnabled()
  click('link', /Reread the assignment/)
  expect(heading('Friday by Noon')).toBeInTheDocument()
})

test('every claim matches its excerpt and the reader can consult the notes in either direction', async () => {
  await openJob()
  begin()
  const statements = file().getAllByRole('button', { expanded: false })
  expect(statements).toHaveLength(3)
  const excerpts = [/both free all morning/, /loading dock for us/, /make the first test cut/]
  const quotes = statements.map((button, i) => {
    fireEvent.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    return file().getByText(excerpts[i]).textContent
  })
  expect(file().queryByText(/freight elevator/)).not.toBeInTheDocument()
  click('link', /read the full meeting notes/)
  expect(heading('Meeting notes')).toBeInTheDocument()
  expect(file().getAllByRole('listitem')).toHaveLength(6)
  quotes.forEach(text => expect(file().getByText(text)).toBeInTheDocument())
  expect(file().getByText(/movers have the freight elevator/)).toBeInTheDocument()
  click('link', /Back to the AI summary/)
  expect(file().getAllByRole('button', { expanded: true })).toHaveLength(3)
  click('button', /Luis and Rae/)
  expect(file().queryByText(excerpts[0])).not.toBeInTheDocument()
})

test('allows an immediate reply and follows the consequences through the lesson and the book', async () => {
  await openJob()
  begin()
  click('button', /^Yes/)
  await waitFor(() => expect(heading('You promised noon.')).toHaveFocus())
  expect(file().getByText('Step 3 of 3')).toBeInTheDocument()
  expect(file().getByText(/Marta canceled her reservation/)).toBeInTheDocument()
  expect(file().getAllByRole('listitem')[2]).toHaveTextContent(/Missing from the summary.*4:11.*freight elevator/)
  expect(file().getByText(/first test cut at one/)).toBeInTheDocument()
  expect(file().getByText(/automation bias/)).toBeInTheDocument()
  expect(file().getByText(/Set the summary aside/)).toBeInTheDocument()
  expect(file().getByRole('link', { name: /Visit The Fourth Company/ })).toHaveAttribute('href', '/ccc#thursdays')
  click('link', 'Explore the book')
  expect(window.location.pathname).toBe(book)
  expect(screen.getByRole('heading', { level: 1, name: 'Make AI Earn Its Place' })).toBeInTheDocument()
})

test('allows the reader to defer without flagging a line, try another reply or start fresh', async () => {
  await openJob('#summary')
  click('button', /Luis and Rae/)
  click('button', /Hold off/)
  click('link', /Change your reply/)
  click('button', /Hold off/)
  click('button', /Ask the crew/)
  expect(file().getByText(/I caught Rae before she left/)).toBeInTheDocument()
  expect(file().getByText(/All three statements/)).toBeInTheDocument()
  click('link', /Try another reply/)
  expect(file().getByRole('button', { expanded: true })).toHaveTextContent('Luis and Rae')
  click('button', /^Yes/)
  click('link', 'Start over')
  expect(heading(question)).toBeInTheDocument()
  begin()
  expect(file().getAllByRole('button', { expanded: false })).toHaveLength(3)
})

test.each([
  ['4:02', /move the wedding/],
  ['4:05', /They’re free/],
  ['4:08', /off the truck at eight/],
  ['4:11', /Good catch/],
  ['4:14', /I read right past that/],
  ['4:16', /I’m glad you stopped me/],
])('gives a specific reply and the full debrief when the reader flags the %s note', async (time, reply) => {
  await openJob('#notes')
  click('button', /Hold off/)
  click('button', new RegExp(time))
  expect(file().getByText(reply)).toBeInTheDocument()
  expect(heading('You asked Dana to wait.')).toBeInTheDocument()
  expect(file().getByText(/All three statements/)).toBeInTheDocument()
  expect(file().getByText(/Try this with your next summary/)).toBeInTheDocument()
  expect(!!file().queryByText(/You found the line/)).toBe(time === '4:11')
})

test.each(['#follow-up', '#compare', '#return-trip', '#unknown'])('opens the invitation for %s without a reply', async hash => {
  await openJob(hash)
  expect(heading(question)).toBeInTheDocument()
  expect(file().queryByText(/elevator/)).not.toBeInTheDocument()
})
