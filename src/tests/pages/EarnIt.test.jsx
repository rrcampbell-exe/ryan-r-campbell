import { afterEach, beforeAll, expect, test, vi } from 'vitest'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import ReactDOM from 'react-dom/client'
import vercel from '../../../vercel.json'

let app
beforeAll(async () => {
  const root = vi.spyOn(ReactDOM, 'createRoot').mockReturnValue({ render(element) { app = element } })
  await import('../../main')
  root.mockRestore()
})
afterEach(() => window.history.replaceState(null, '', '/'))

const book = '/books/make-ai-earn-its-place'
const welcome = 'Put your judgment to work.'
const friday = '/earnit/friday-by-noon'
const park = '/earnit/park-once'
const same = '/earnit/same-as-last-time'
const heading = name => screen.findByRole('heading', { level: 1, name }, { timeout: 4000 })
const click = name => fireEvent.click(screen.getByRole('link', { name }))
const url = () => window.location.pathname + window.location.search + window.location.hash
const open = path => {
  window.history.replaceState(null, '', path)
  render(app)
}

test('links the book to the exercises in chapter order without spoiling the reveals', async () => {
  open(book)
  click(/Try the interactive exercises/)
  await heading(welcome)
  expect(url()).toBe('/earnit')
  expect(document.title).toBe('Interactive exercises | Make AI Earn Its Place | Ryan R. Campbell')
  expect(document.querySelector('meta[property="og:url"]')).toHaveAttribute('content', 'https://www.ryanrcampbell.com/earnit')
  const collection = within(screen.getByRole('list', { name: 'Interactive exercises' }))
  const entries = collection.getAllByRole('listitem')
  expect(entries).toHaveLength(3)
  expect(entries[0]).toHaveTextContent(/Chapter One.*3–4 minutes.*How many ideas can you come up with.*Park Once/)
  expect(entries[1]).toHaveTextContent(/Chapter Two.*3 minutes.*How carefully do you check AI’s work.*Friday by Noon/)
  expect(entries[2]).toHaveTextContent(/Chapter Three.*2 minutes.*Could you take the next one.*Same as Last Time/)
  expect(screen.getByRole('main')).not.toHaveTextContent(/fixation|sandwich board|elevator|automation bias|test cut|transfer of learning/i)
  expect(screen.getByRole('link', { name: 'Make AI Earn Its Place' })).toHaveAttribute('href', book)
})

test('jumps to the exercise list without dropping the workshop link settings', async () => {
  open('/earnit?first=reader&utm_source=workshop')
  await heading(welcome)
  click('Exercises')
  expect(url()).toBe('/earnit?first=reader&utm_source=workshop#exercises')
  await waitFor(() => expect(screen.getByRole('heading', { name: /How many ideas/ })).toHaveFocus())
  click('Begin the exercise, Park Once')
  await heading('Park Once')
  click('Let’s get to work')
  expect(await heading('What would you suggest?')).toBeVisible()
  expect(screen.queryByText(/sandwich board/)).toBeNull()
})

test.each([
  ['Park Once', park],
  ['Friday by Noon', friday],
  ['Same as Last Time', same],
])('opens the %s assignment directly and focuses the heading', async (name, path) => {
  open('/earnit?utm_source=workshop')
  await heading(welcome)
  click('Begin the exercise, ' + name)
  const assignment = await heading(name)
  await waitFor(() => expect(assignment).toHaveFocus())
  expect(screen.getByText('Step 1 of 3')).toBeInTheDocument()
  expect(url()).toBe(path + '?utm_source=workshop#assignment')
  expect(document.querySelector('meta[property="og:url"]')).toHaveAttribute('content', 'https://www.ryanrcampbell.com' + path)
})

test('keeps referrals on step changes, cross-links and returns to the exercise list', async () => {
  open('/earnit?utm_source=book#notes')
  await heading('Meeting notes')
  click(/Back to the AI summary/)
  fireEvent.click(screen.getByRole('button', { name: /^Yes/ }))
  expect(url()).toBe(friday + '?utm_source=book#follow-up')
  expect(screen.getByRole('link', { name: 'Try Park Once' })).toHaveAttribute('href', park + '?utm_source=book')
  expect(screen.getByRole('link', { name: 'Try Same as Last Time' })).toHaveAttribute('href', same + '?utm_source=book')
  click('All exercises')
  await heading(welcome)
  expect(url()).toBe('/earnit?utm_source=book#exercises')
  await waitFor(() => expect(screen.getByRole('heading', { name: /How many ideas/ })).toHaveFocus())
})

test.each(['/earn-it', '/maieip'])('permanently redirects %s to the collection on Vercel', source => {
  expect(vercel.redirects).toContainEqual({ source, destination: '/earnit', permanent: true })
})

test.each([
  ['/maieip', '/earnit', welcome],
  ['/earn-it?utm_source=book', '/earnit?utm_source=book', welcome],
  ['/maieip?utm_source=podcast#assignment', friday + '?utm_source=podcast#assignment', 'Friday by Noon'],
  ['/maieip/#notes', friday + '#notes', 'Meeting notes'],
  ['/earnit#summary', friday + '#summary', 'AI summary'],
  ['/earn-it/#flag', friday + '#flag', 'What should Dana check?'],
  ['/earnit#welcome', friday + '#welcome', 'How carefully do you check AI’s work?'],
  ['/earnit#other', '/earnit#other', welcome],
])('replaces %s in browser history without losing referrals or the requested step', async (source, target, name) => {
  const length = window.history.length
  open(source)
  await heading(name)
  expect(url()).toBe(target)
  expect(window.history.length).toBe(length)
})
