import ReactDOM from 'react-dom/client'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, beforeAll, expect, test, vi } from 'vitest'

let app

beforeAll(async () => {
  // Capture the real route tree without mounting a second React root.
  const createRoot = vi.spyOn(ReactDOM, 'createRoot').mockReturnValue({
    render(element) { app = element },
  })
  await import('../main')
  createRoot.mockRestore()
})

afterEach(() => window.history.replaceState(null, '', '/'))

test('the legacy author address still opens the fiction catalog', () => {
  window.history.replaceState(null, '', '/author')
  render(app)
  expect(screen.getByRole('heading', { level: 1, name: 'Books' })).toBeInTheDocument()
  expect(screen.getByTestId('scambait')).toBeInTheDocument()
})

test('the legacy tech address redirects to the existing software section', async () => {
  window.history.replaceState(null, '', '/tech')
  render(app)
  await screen.findByRole('heading', { name: 'Software and product' })
  expect(window.location.pathname + window.location.hash).toBe('/work#software-and-product')
  expect(document.getElementById('software-and-product')).toBeInTheDocument()
})


test.each([
  ['the-cosmically-conscious-corporation', 'The Cosmically Conscious Corporation', 'Rather than present an argument against profit or appeal to corporate benevolence', 'Make AI Earn Its Place', '271109265'],
  ['make-ai-earn-its-place', 'Make AI Earn Its Place', 'Good AI doesn’t guarantee good work.', 'The Cosmically Conscious Corporation', '271109378'],
])('directly loads the forthcoming book route %s', async (slug, title, excerpt, companionTitle, goodreadsId) => {
  window.history.replaceState(null, '', `/books/${slug}`)
  render(app)
  const main = screen.getByRole('main')
  expect(within(main).getAllByRole('heading', { level: 1 })).toHaveLength(1)
  expect(within(main).getByRole('heading', { name: title, level: 1 })).toBeInTheDocument()
  expect(main).toHaveTextContent(excerpt.replace('’', "'"))
  expect(main).toHaveTextContent('Forthcoming in 2027')
  expect(main).toHaveTextContent('Paperback and ebook')
  expect(within(main).getByRole('link', { name: 'Get publication updates' })).toHaveAttribute('href', 'https://www.r-on-everything.com/subscribe')
  expect(within(main).getByRole('link', { name: 'Add to Goodreads' }))
    .toHaveAttribute('href', `https://www.goodreads.com/book/show/${goodreadsId}-${slug}`)
  expect(within(main).getByRole('link', { name: '← All books' })).toHaveAttribute('href', '/books#forthcoming')
  expect(within(main).getByRole('link', { name: companionTitle })).toBeInTheDocument()
  expect(main.querySelector('h1 cite')).toHaveTextContent(title)
  expect(main.querySelector('.forthcoming-book__prose cite')).toHaveTextContent(title)
  expect(main.querySelector('.forthcoming-book__related h3 cite')).toHaveTextContent(companionTitle)
  expect(main.querySelector('.forthcoming-book__related p cite')).toHaveTextContent(companionTitle)
  expect(document.querySelector('meta[name="description"]').content).not.toContain('<cite')
  expect(within(main).queryByRole('link', { name: /buy|preorder/i })).not.toBeInTheDocument()
  expect(within(main).queryByAltText(/^Cover of/)).not.toBeInTheDocument()
  await waitFor(() => expect(document.title).toBe(`${title} | Ryan R. Campbell`))
  expect(document.querySelector('meta[property="og:url"]')).toHaveAttribute('content', `https://www.ryanrcampbell.com/books/${slug}`)

  fireEvent.click(within(main).getByRole('link', { name: 'Read an advance copy' }))
  expect(window.location.pathname).toBe('/advance-readers')
  expect(await screen.findByRole('checkbox', { name: title })).toBeChecked()
  expect(screen.getByRole('checkbox', { name: companionTitle })).not.toBeChecked()
})

test('navigates from the book catalog to each forthcoming page and back', async () => {
  window.history.replaceState(null, '', '/books')
  render(app)
  const catalog = document.getElementById('forthcoming')
  fireEvent.click(within(catalog).getByRole('link', { name: 'Make AI Earn Its Place' }))
  await screen.findByRole('heading', { name: 'Make AI Earn Its Place', level: 1 })
  fireEvent.click(within(screen.getByRole('main')).getByRole('link', { name: 'The Cosmically Conscious Corporation' }))
  await screen.findByRole('heading', { name: 'The Cosmically Conscious Corporation', level: 1 })
  fireEvent.click(within(screen.getByRole('main')).getByRole('link', { name: '← All books' }))
  await screen.findByRole('heading', { name: 'Books', level: 1 })
  expect(window.location.pathname + window.location.hash).toBe('/books#forthcoming')
})

test('unknown book URLs continue to redirect to the catalog', async () => {
  window.history.replaceState(null, '', '/books/not-a-book')
  render(app)
  await screen.findByRole('heading', { name: 'Books', level: 1 })
  expect(window.location.pathname).toBe('/books')
})
