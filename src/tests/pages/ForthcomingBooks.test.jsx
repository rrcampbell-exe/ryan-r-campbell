import { afterEach, expect, test, vi } from 'vitest'
import { render, within } from '@testing-library/react'
import { BooksLanding, GeneralLanding } from '../../pages'
import ContextAndRouterProvider from '../test-utils'

afterEach(() => vi.unstubAllGlobals())

test.each([GeneralLanding, BooksLanding])('shows forthcoming titles on %s', (Page) => {
  vi.stubGlobal('fetch', () => new Promise(() => {}))
  const { container } = render(<ContextAndRouterProvider><Page /></ContextAndRouterProvider>)
  const section = container.querySelector('#forthcoming')
  expect(section).toHaveTextContent('Forthcoming in 2027')
  expect(section).toHaveTextContent('The Cosmically Conscious Corporation')
  const second = within(section).getByText('Make AI Earn Its Place').closest('article')
  expect(second).toHaveTextContent('Before we ask')
  expect(second.querySelector('a, img, button')).toBeNull()
  expect(within(section).getByText(/Get publication updates/)).toHaveAttribute('href', 'https://www.r-on-everything.com/subscribe')
  if (Page === BooksLanding) {
    expect(container.querySelector('a[href="#forthcoming"]')).toBeInTheDocument()
    expect(container.querySelector('a[href="#published-fiction"]')).toBeInTheDocument()
    expect(section.nextElementSibling.id).toBe('published-fiction')
    expect(container.querySelector('#scambait')).toBeInTheDocument()
  } else {
    expect(container.querySelector('.editorial-books h2')).toHaveTextContent('Fiction for a curious world.')
    expect(section.previousElementSibling).toHaveClass('editorial-hero')
    expect(section.nextElementSibling).toHaveClass('editorial-feature')
  }
})
