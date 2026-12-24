import { expect, test } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import NotFound from '../../pages/Landing/NotFound'
import ContextAndRouterProvider from '../test-utils'

test('focuses the missing page and shows the site mark between the photos with links back to the site', () => {
  render(
    <ContextAndRouterProvider>
      <NotFound />
    </ContextAndRouterProvider>
  )

  const page = screen.getByRole('main', { name: 'Page not found' })
  expect(page).toHaveFocus()
  const photos = page.querySelectorAll('.image-container img')
  expect(photos).toHaveLength(3)
  expect(photos[1]).toHaveAttribute('src', '/favicon.svg')
  photos.forEach(image => expect(image.getAttribute('src')).toMatch(/^\//))
  expect(within(page).getByRole('link', { name: 'Return home' })).toHaveAttribute('href', '/')
  expect(within(page).getByRole('link', { name: 'Contact me' })).toHaveAttribute('href', '/contact')
})
