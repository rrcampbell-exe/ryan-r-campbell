import { afterEach, expect, test } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { AdvanceReaders } from '../../pages'
import ContextAndRouterProvider from '../test-utils'

afterEach(() => window.history.replaceState(null, '', '/'))

function renderSignup(search = '') {
  window.history.replaceState(null, '', '/advance-readers' + search)
  render(<ContextAndRouterProvider><AdvanceReaders /></ContextAndRouterProvider>)
  return screen.getByRole('button', { name: 'Continue to Google Forms' }).form
}

test('offers free digital copies and asks for a book before continuing', () => {
  const form = renderSignup()
  const main = screen.getByRole('main')
  expect(main).toHaveTextContent('EPUB and PDF')
  expect(main).toHaveTextContent('Feedback and reviews are entirely optional')
  expect(main).toHaveTextContent('This won’t sign you up for my newsletter')
  expect(screen.getByRole('link', { name: 'Learn more about the books' })).toHaveAttribute('href', '/books#forthcoming')
  expect(fireEvent.submit(form)).toBe(false)
  expect(screen.getByRole('alert')).toHaveTextContent('Choose at least one book')
  const first = screen.getAllByRole('checkbox')[0]
  expect(first).toHaveFocus()
  fireEvent.click(first)
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  expect(fireEvent.submit(form)).toBe(true)
})

test('only sends selected titles to the Google Forms reader view, including both or a changed selection', () => {
  const form = renderSignup('?book=unknown&email=ignored&entry.531932993=ignored')
  expect(form.action).toBe('https://docs.google.com/forms/d/e/1FAIpQLSf4z9uC1LqK2ch_VKPTjoo4TIzV7YMuoeuc4gPdChJ50JMLmQ/viewform')
  expect(form.method).toBe('get')
  const [ccc, ai] = screen.getAllByRole('checkbox')
  expect([...new FormData(form)]).toEqual([['usp', 'pp_url']])
  fireEvent.click(ccc)
  fireEvent.click(ai)
  expect([...new FormData(form)]).toEqual([
    ['usp', 'pp_url'],
    ['entry.531932993', 'The Cosmically Conscious Corporation'],
    ['entry.531932993', 'Make AI Earn Its Place'],
  ])
  fireEvent.click(ccc)
  expect(new FormData(form).getAll('entry.531932993')).toEqual(['Make AI Earn Its Place'])
})
