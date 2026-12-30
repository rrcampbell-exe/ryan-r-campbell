import { afterEach, beforeAll, expect, test, vi } from 'vitest'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import ReactDOM from 'react-dom/client'

let app
beforeAll(async () => {
  const root = vi.spyOn(ReactDOM, 'createRoot').mockReturnValue({ render(element) { app = element } })
  await import('../../main')
  root.mockRestore()
})
afterEach(() => {
  vi.unstubAllGlobals()
  window.history.replaceState(null, '', '/')
})

const page = () => within(screen.getByRole('article'))
const click = (role, name) => fireEvent.click(page().getByRole(role, { name }))
const idea = value => fireEvent.change(page().getByRole('textbox'), { target: { value } })
const first = 'Store small packages at the front desk.'
const second = 'Include a map in the email.'

async function start(query) {
  window.history.replaceState(null, '', '/earnit/park-once' + query)
  render(app)
  await screen.findByRole('article', {}, { timeout: 4000 })
}

function begin() {
  click('link', 'Begin the exercise')
  click('link', 'Let’s get to work')
}

function review(order) {
  begin()
  idea(first)
  click('button', 'Keep this idea')
  if (order === 'reader') click('link', 'Continue')
  idea(second)
  click('button', 'Give Dana both ideas')
}

test('opens without spoilers, keeps the first thought independent and preserves referrals', async () => {
  await start('?first=reader&utm_source=book')
  expect(screen.getByRole('article')).not.toHaveTextContent(/sign|sandwich board|fixation|warehouse/i)
  click('link', 'Begin the exercise')
  await waitFor(() => expect(page().getByRole('heading', { name: 'Park Once' })).toHaveFocus())
  expect(screen.getByRole('article')).toHaveTextContent('34 of the 86')
  click('link', 'Let’s get to work')
  expect(screen.getByRole('article')).not.toHaveTextContent(/sandwich board|fixation/i)
  idea('   ')
  expect(page().getByRole('button', { name: 'Keep this idea' })).toBeDisabled()
  idea(first)
  click('link', /Reread the assignment/)
  click('link', 'Let’s get to work')
  expect(page().getByLabelText('Your first idea')).toHaveValue(first)
  click('button', 'Keep this idea')
  expect(page().getByText(first)).toBeVisible()
  expect(page().getByText(/Place a yellow sandwich board/)).toBeVisible()
  click('link', 'Continue')
  expect(page().getByLabelText('Your second idea')).toHaveValue('')
  expect(page().getByRole('button', { name: 'Give Dana both ideas' })).toBeDisabled()
  expect(window.location.search).toBe('?first=reader&utm_source=book')
  expect(JSON.stringify(window.history.state)).not.toContain(first)
})

test.each([
  ['ai', 'Neither of them', /Both your ideas needed/, /alternatives to the sandwich board/, /reflective directional sign/],
  ['reader', 'One of them', /unreasonable landlord/, /find the warehouse without/, /Include a photograph/],
  ['ai', 'Both of them', /save Luis a call/, /without having to park twice/, /secure pickup cabinet/],
])('shows %s first, then handles “%s” and a scripted prompt', async (order, choice, feedback, prompt, reply) => {
  await start('?first=' + order)
  review(order)
  const labels = page().getAllByText(/^(Your first idea|AI’s suggestion|Your second idea)$/).map(el => el.textContent)
  expect(labels).toEqual(order === 'ai'
    ? ['AI’s suggestion', 'Your first idea', 'Your second idea']
    : ['Your first idea', 'AI’s suggestion', 'Your second idea'])
  expect(page().getByText(second)).toBeVisible()
  expect(screen.getByRole('article')).not.toHaveTextContent('fixation')
  click('button', choice)
  expect(page().getByText(feedback)).toBeVisible()
  expect(page().getByText('fixation')).toBeVisible()
  expect(page().getByText(order === 'ai' ? /You saw the assistant/ : /You had a chance/)).toBeVisible()
  click('button', prompt)
  expect(page().getByText(reply)).toBeVisible()
  expect(page().getAllByRole('listitem')).toHaveLength(3)
  click('link', /See what the other two/)
  expect(page().getAllByRole('listitem')).toHaveLength(9)
  expect(page().getByText(reply)).not.toBeVisible()
  fireEvent.click(page().getByText('Your prompt ·'))
  expect(page().getByText(reply)).toBeVisible()
  expect(page().getByRole('link', { name: 'Try Friday by Noon' })).toHaveAttribute('href', '/earnit/friday-by-noon')
  expect(page().getByRole('link', { name: 'All exercises' })).toHaveAttribute('href', '/earnit#exercises')
  expect(page().getByRole('link', { name: 'Explore the book' })).toHaveAttribute('href', '/books/make-ai-earn-its-place')
  click('button', 'Try the other version')
  begin()
  expect(page().getByRole('textbox')).toHaveValue('')
  expect(Boolean(page().queryByText(/Place a yellow/))).toBe(order === 'reader')
})

test('copies only the reusable prompt, offers a fallback and clears the page on restart', async () => {
  const writeText = vi.fn().mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error('Blocked'))
  vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } })
  await start('?first=ai')
  review('ai')
  click('button', 'Both of them')
  click('button', /alternatives to the sandwich board/)
  click('link', /See what the other two/)
  click('button', 'Copy prompt')
  expect(await page().findByText('Prompt copied.')).toBeVisible()
  expect(writeText).toHaveBeenCalledWith(page().getByText(/Here’s what I’m trying/).textContent)
  click('button', 'Copy prompt')
  expect(await page().findByText(/copy it manually/)).toBeVisible()
  click('button', 'Start over')
  begin()
  expect(page().getByText(/Place a yellow sandwich board/)).toBeVisible()
  expect(page().getByRole('textbox')).toHaveValue('')
})

test('a fresh visit to an answer-dependent step starts at the invitation', async () => {
  await start('#reveal')
  expect(page().getByRole('link', { name: 'Begin the exercise' })).toBeVisible()
  expect(screen.getByRole('article')).not.toHaveTextContent('fixation')
})
