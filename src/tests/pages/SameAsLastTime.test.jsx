import { afterEach, expect, test } from 'vitest'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from '../../Theme'
import SameAsLastTime from '../../pages/SameAsLastTime/SameAsLastTime'

const path = '/earnit/same-as-last-time'
const page = () => within(screen.getByRole('article'))
const follow = name => fireEvent.click(page().getByRole('link', { name }))
const write = value => fireEvent.change(page().getByRole('textbox'), { target: { value } })
const submit = () => page().getByRole('button', { name: 'See what happened' })

afterEach(() => window.history.replaceState(null, '', '/'))

function open(suffix = '') {
  window.history.replaceState(null, '', path + suffix)
  render(
    <ThemeProvider>
      <BrowserRouter><SameAsLastTime /></BrowserRouter>
    </ThemeProvider>
  )
}

test('shows one worked example before asking for an independent pickup instruction', async () => {
  open()
  expect(page().getByRole('heading')).toHaveTextContent('Could you take the next one?')
  expect(page().getByText(/About 2 minutes/)).toBeVisible()
  expect(screen.getByRole('article')).not.toHaveTextContent(/1 p.m.|wedding programs|transfer of learning/)
  follow('Begin the exercise')
  expect(page().getByText('Step 1 of 3')).toBeVisible()
  expect(page().getByText(/We’re all done with the loaner/)).toBeVisible()
  expect(page().getByText(/AI assistant · Scripted response/)).toBeVisible()
  expect(page().getByText(/Schedule the pickup for 1 p.m./)).toHaveTextContent(/finished using the loaner/)
  follow('Take the next one')
  await waitFor(() => expect(page().getByRole('heading')).toHaveFocus())
  expect(page().getByText('Step 2 of 3')).toBeVisible()
  expect(page().getByText(/wedding programs/)).toBeVisible()
  expect(screen.getByRole('article')).not.toHaveTextContent(/Scripted response|3:17|test cut|transfer of learning/i)
  expect(page().getByRole('textbox', { name: /When should the crew/ })).toHaveAccessibleDescription(/stays on this page/)
  expect(submit()).toBeDisabled()
  write('    ')
  expect(submit()).toBeDisabled()
  write('Check with the customer.')
  follow(/Reread the first request/)
  follow('Take the next one')
  expect(page().getByRole('textbox')).toHaveValue('Check with the customer.')
})

test('reveals the timeline and takeaway together, with no verdict or second decision', async () => {
  open('?utm_source=book#decision')
  const instruction = 'Pick it up at delivery.'
  write(instruction)
  fireEvent.click(submit())
  await waitFor(() => expect(page().getByRole('heading', { level: 1 })).toHaveFocus())
  expect(window.location.search + window.location.hash).toBe('?utm_source=book#reveal')
  expect(JSON.stringify(window.history.state)).not.toContain(instruction)
  expect(page().getByText('Step 3 of 3')).toBeVisible()
  expect(page().getByText(instruction)).toBeVisible()
  expect(page().getAllByRole('term').map(el => el.textContent)).toEqual(['1:00 p.m.', '2:45 p.m.', '2:52 p.m.', '3:17 p.m.'])
  expect(page().getByText(/test cut comes out crooked/)).toBeVisible()
  expect(page().getByText(/Collect the loaner once the customer confirms/)).toBeVisible()
  expect(page().getByText('transfer of learning')).toBeVisible()
  expect(page().queryByRole('button')).toBeNull()
  expect(page().queryByRole('textbox')).toBeNull()
  expect(page().getByRole('link', { name: 'Explore the book' })).toHaveAttribute('href', '/books/make-ai-earn-its-place')
  expect(page().getByRole('link', { name: 'All exercises' })).toHaveAttribute('href', '/earnit?utm_source=book#exercises')
  expect(page().queryByRole('link', { name: 'Try Same as Last Time' })).toBeNull()
  expect(page().getByRole('link', { name: 'Try Friday by Noon' })).toHaveAttribute('href', '/earnit/friday-by-noon?utm_source=book')
  follow('Start over')
  follow('Begin the exercise')
  follow('Take the next one')
  expect(page().getByRole('textbox')).toHaveValue('')
})

test('a shared reveal link without a response opens the invitation without spoilers', () => {
  open('#reveal')
  expect(page().getByRole('link', { name: 'Begin the exercise' })).toBeVisible()
  expect(screen.getByRole('article')).not.toHaveTextContent(/3:17|transfer of learning/)
})
