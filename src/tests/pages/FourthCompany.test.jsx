import { afterEach, beforeAll, expect, test, vi } from 'vitest'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import ReactDOM from 'react-dom/client'
import memos from '../../content/interoffice-memos.json'
import statements from '../../content/cosmic-consciousness-review.json'

let app
beforeAll(async () => {
  const root = vi.spyOn(ReactDOM, 'createRoot').mockReturnValue({
    render(element) { app = element },
  })
  await import('../../main')
  root.mockRestore()
})

afterEach(() => {
  window.history.replaceState(null, '', '/')
  vi.unstubAllGlobals()
})

const click = (role, name) => fireEvent.click(screen.getByRole(role, { name }))
const article = () => within(screen.getByRole('article'))

async function openDesk(hash = '') {
  window.history.replaceState(null, '', '/ccc' + hash)
  render(app)
  await screen.findByRole('heading', { level: 1, name: 'The Fourth Company' })
}

test('links the book, the signed letter and the first Thursday memo', async () => {
  const book = '/books/the-cosmically-conscious-corporation'
  window.history.replaceState(null, '', book)
  render(app)
  click('link', /The Fourth Company/)
  expect(window.location.pathname).toBe('/ccc')
  expect(await screen.findByText(/P.S. I’ve put you down for Thursdays at four/)).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'The Cosmically Conscious Corporation' })).toHaveAttribute('href', book)
  expect(document.title).toBe('The Fourth Company | Ryan R. Campbell')
  expect(document.querySelector('meta[property="og:url"]')).toHaveAttribute('content', 'https://www.ryanrcampbell.com/ccc')
  click('link', 'Open the first memo')
  const subject = article().getByRole('heading', { name: 'Can we make Thursdays optional?' })
  await waitFor(() => expect(subject).toHaveFocus())
  expect(window.location.hash).toBe('#thursdays')
  click('link', 'Welcome letter')
  expect(article().getByText('Ryan R. Campbell')).toBeInTheDocument()
})

test.each(memos)('pairs every $title decision with its reply and example', async memo => {
  await openDesk('#' + memo.slug)
  expect(screen.getByRole('link', { name: memo.title })).toHaveAttribute('aria-current', 'page')
  for (const [index, choice] of memo.choices.entries()) {
    click('button', choice.action)
    expect(article().getByText(choice.reply)).toBeInTheDocument()
    expect(article().getByText(choice.question)).toBeInTheDocument()
    click('button', /Revisit the decision/)
    const input = article().getByRole('textbox', { name: 'Your draft (optional)' })
    expect(input).toHaveValue('')
    const draft = 'My own reply ' + index
    fireEvent.change(input, { target: { value: draft } })
    click('button', /See one possible response/)
    expect(article().getByText(choice.example)).toBeInTheDocument()
    expect(article().getByText(memo.application)).toBeInTheDocument()
    expect(JSON.stringify(window.history.state)).not.toContain(draft)
    expect(window.location.hash).toBe('#' + memo.slug)
    click('button', /Your draft/)
    expect(article().getByRole('textbox')).toHaveValue(draft)
    click('button', /Reread the reply/)
    click('button', /Try another reply/)
  }
})

test('opens the real Field Note, walks through all three memos and moves on to the reader’s workplace', async () => {
  await openDesk('#thursdays')
  for (const memo of memos) {
    click('button', memo.choices[0].action)
    click('button', /Revisit the decision/)
    click('button', /See one possible response/)
    if (memo.slug === 'street-sweeper') {
      click('button', /Did the fix work/)
      const download = article().getByRole('link', { name: 'Download worksheet' })
      expect(download).toHaveAttribute('href', '/downloads/did-the-fix-work.pdf')
      expect(download).toHaveAttribute('download')
      expect(article().getByRole('link', { name: 'View in Field Notes' })).toHaveAttribute('href', '/field-notes#did-the-fix-work')
      click('button', /Back to the memo/)
    }
    fireEvent.click(article().getByRole('link', { name: /Open the next memo|Bring your own decision/ }))
  }
  expect(window.location.hash).toBe('#your-decision')
  click('button', /still time to change/)
  expect(article().getByText('Before you decide')).toBeInTheDocument()
  fireEvent.change(article().getByRole('textbox'), { target: { value: 'For my own use' } })
  click('button', /Go back/)
  click('button', /already made the decision/)
  expect(article().getByText('Taking stock')).toBeInTheDocument()
  expect(article().getByRole('textbox')).toHaveValue('')
  click('button', /Did the fix work/)
  expect(article().queryByRole('link', { name: 'Open the next memo' })).not.toBeInTheDocument()
  click('button', /Your decision/)
  expect(article().getByText('Taking stock')).toBeInTheDocument()
})

test('leaves no saved draft when the reader returns from the book', async () => {
  await openDesk('#walkthrough')
  click('button', /Pass on the recording/)
  click('button', /Revisit the decision/)
  fireEvent.change(article().getByRole('textbox'), { target: { value: 'I would pass' } })
  click('link', 'The Cosmically Conscious Corporation')
  expect(screen.getByRole('heading', { level: 1, name: 'The Cosmically Conscious Corporation' })).toBeInTheDocument()
  click('link', /The Fourth Company/)
  click('link', 'Could You Walk Us Through That?')
  click('button', /Pass on the recording/)
  click('button', /Revisit the decision/)
  expect(article().getByRole('textbox')).toHaveValue('')
})

test.each([0, 1, 2])('continues from the street sweeper worksheet to Luis after option %i', async index => {
  await openDesk('#street-sweeper')
  fireEvent.click(article().getAllByRole('button')[index])
  click('button', /Revisit the decision/)
  click('button', /See one possible response/)
  const nextMemo = () => article().getByRole('link', { name: 'Open the next memo' })
  expect(nextMemo()).toHaveAttribute('href', '/ccc#walkthrough')
  click('button', /Did the fix work/)
  fireEvent.click(nextMemo())
  expect(window.location.hash).toBe('#walkthrough')
  expect(article().getByText('You, Luis, one of the installers')).toBeInTheDocument()
})

test('opens the review from the desk and copies the ten survey statements in order', async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal('navigator', { clipboard: { writeText } })
  await openDesk()
  click('link', 'The Cosmic Consciousness Review')
  expect(window.location.hash).toBe('#cosmic-consciousness-review')
  const heading = article().getByRole('heading', { name: 'The Cosmic Consciousness Review' })
  await waitFor(() => expect(heading).toHaveFocus())
  const download = article().getByRole('link', { name: 'Download worksheet' })
  expect(download).toHaveAttribute('href', '/downloads/cosmic-consciousness-review.pdf')
  expect(download).toHaveAttribute('download')
  expect(article().getByRole('link', { name: /Preview the worksheet/ })).toHaveAttribute('href', download.getAttribute('href'))
  click('button', 'Copy all 10 statements')
  expect(statements).toHaveLength(10)
  expect(writeText).toHaveBeenCalledWith(statements.join('\n'))
  expect(await article().findByText(/Copied all ten/)).toHaveAttribute('role', 'status')
})

test('opens a shareable review and reveals the same text when clipboard access is blocked', async () => {
  vi.stubGlobal('navigator', { clipboard: { writeText: vi.fn().mockRejectedValue(new Error('Blocked')) } })
  await openDesk('#cosmic-consciousness-review')
  expect(screen.getByRole('link', { name: 'The Cosmic Consciousness Review' })).toHaveAttribute('aria-current', 'page')
  click('button', 'Copy all 10 statements')
  expect(await article().findByText(/copy them manually/)).toBeVisible()
  expect(article().getAllByRole('listitem').map(item => item.textContent)).toEqual(statements)
  expect(article().getByText(statements[0])).toBeVisible()
})

test('continues to the review from Taking stock and its Field Note', async () => {
  await openDesk('#your-decision')
  click('button', /already made the decision/)
  const review = () => article().getByRole('link', { name: 'Open the Cosmic Consciousness Review' })
  expect(review()).toHaveAttribute('href', '/ccc#cosmic-consciousness-review')
  click('button', /Did the fix work/)
  fireEvent.click(review())
  expect(article().getByRole('heading', { name: 'The Cosmic Consciousness Review' })).toBeVisible()
})
