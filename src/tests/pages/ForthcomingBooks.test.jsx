import { afterEach, expect, test, vi } from 'vitest'
import { render, within } from '@testing-library/react'
import { BooksLanding, GeneralLanding } from '../../pages'
import ForthcomingBookLanding from '../../pages/Books/ForthcomingBookLanding'
import { forthcomingBooks } from '../../constants/forthcoming-books'
import ContextAndRouterProvider from '../test-utils'

afterEach(() => vi.unstubAllGlobals())

test.each([GeneralLanding, BooksLanding])('shows forthcoming titles on %s', (Page) => {
  vi.stubGlobal('fetch', () => new Promise(() => {}))
  const { container } = render(<ContextAndRouterProvider><Page /></ContextAndRouterProvider>)
  const section = container.querySelector('#forthcoming')
  expect(section).toHaveTextContent('Forthcoming in 2027')
  expect(section).toHaveTextContent('The Cosmically Conscious Corporation')
  const firstLink = within(section).getByRole('link', { name: 'The Cosmically Conscious Corporation' })
  const secondLink = within(section).getByRole('link', { name: 'Make AI Earn Its Place' })
  expect(firstLink).toHaveAttribute('href', '/books/the-cosmically-conscious-corporation')
  expect(secondLink).toHaveAttribute('href', '/books/make-ai-earn-its-place')
  expect(firstLink.closest('article')).toHaveTextContent('Through ten principles')
  expect(secondLink.closest('article')).toHaveTextContent('AI can make us faster without making our work better.')
  expect(within(section).getByRole('link', { name: 'Become an advance reader' })).toHaveAttribute('href', '/advance-readers')
  expect(section.querySelector('img, button')).toBeNull()
  expect(within(section).queryByRole('link', { name: /interactive companion|related essay/i })).toBeNull()
  expect(within(section).getAllByRole('link')).toHaveLength(Page === BooksLanding ? 6 : 4)
  expect(within(section).getByText(/Get publication updates/)).toHaveAttribute('href', 'https://www.r-on-everything.com/subscribe')
  if (Page === BooksLanding) {
    expect(within(firstLink.closest('article')).getByRole('link', { name: /Add to Goodreads.*The Cosmically Conscious Corporation/ }))
      .toHaveAttribute('href', 'https://www.goodreads.com/book/show/271109265-the-cosmically-conscious-corporation')
    expect(within(secondLink.closest('article')).getByRole('link', { name: /Add to Goodreads.*Make AI Earn Its Place/ }))
      .toHaveAttribute('href', 'https://www.goodreads.com/book/show/271109378-make-ai-earn-its-place')
    expect(container.querySelector('a[href="#forthcoming"]')).toBeInTheDocument()
    expect(container.querySelector('a[href="#published-fiction"]')).toBeInTheDocument()
    expect(section.nextElementSibling.id).toBe('published-fiction')
    expect(container.querySelector('#scambait')).toBeInTheDocument()
  } else {
    expect(within(section).queryByRole('link', { name: /Goodreads/ })).not.toBeInTheDocument()
    expect(container.querySelector('.editorial-books h2')).toHaveTextContent('Fiction for a curious world.')
    expect(section.previousElementSibling).toHaveClass('editorial-hero')
    expect(section.nextElementSibling).toHaveClass('editorial-feature')
  }
})

test.each([
  ['ccc', /Enter The Fourth Company/, '/ccc', '/art/fourth-company.webp'],
  ['maieip', /Try the interactive exercises/, '/earnit', '/art/earn-it.webp'],
])('places the illustrated companion after the book description for %s', (key, name, href, image) => {
  const book = forthcomingBooks.find(item => item.advanceReaderKey === key)
  const { getByRole } = render(
    <ContextAndRouterProvider><ForthcomingBookLanding book={book} /></ContextAndRouterProvider>
  )
  const companion = getByRole('link', { name })
  expect(companion).toHaveAttribute('href', href)
  expect(companion.querySelector('img')).toHaveAttribute('src', image)
  expect(getByRole('region', { name: 'About the book' }).nextElementSibling).toBe(companion)
  expect(companion.nextElementSibling).toBe(getByRole('region', { name: 'About the author' }))
  if (key === 'ccc') {
    expect(getByRole('link', { name: /Read the related essay/ }))
      .toHaveAttribute('href', 'https://www.r-on-everything.com/p/what-happens-after-we-look-up')
  }
})
