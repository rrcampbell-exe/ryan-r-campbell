import { readFileSync } from 'node:fs'
import { renderHook } from '@testing-library/react'
import { expect, test } from 'vitest'
import useMetaTags from '../hooks/useMetaTags'

test('the shared HTML lets link previews keep the requested URL before React runs', () => {
  const html = readFileSync('index.html', 'utf8')
  const page = new DOMParser().parseFromString(html, 'text/html')
  expect(page.querySelector('meta[property="og:title"]')).not.toBeNull()
  expect(page.querySelector('meta[property="og:url"]')).toBeNull()
})

test('leaving a book companion removes its sharing URL from the next page', () => {
  const url = 'https://www.ryanrcampbell.com/ccc'
  const { unmount } = renderHook(() => useMetaTags([
    { type: 'property', name: 'og:url', content: url },
  ]))
  const tag = () => document.querySelector('meta[property="og:url"]')
  expect(tag()).toHaveAttribute('content', url)
  unmount()
  expect(tag()).toBeNull()
})
