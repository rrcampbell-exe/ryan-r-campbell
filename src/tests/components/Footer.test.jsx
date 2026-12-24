import { describe, expect, test, vi } from 'vitest'
import { Footer } from '../../components'
import { render } from '@testing-library/react'
import ContextAndRouterProvider from '../test-utils'

describe('Footer', () => {
  test('default snapshot', () => {
    vi.setSystemTime(new Date('2026-06-01T12:00:00Z')) // Stable copyright year
    const { asFragment } = render(
      <ContextAndRouterProvider>
        <Footer />
      </ContextAndRouterProvider>
    )
    expect(asFragment()).toMatchSnapshot()
  })
  test('should contain the current year', () => {
    vi.setSystemTime(new Date('2030-06-01T12:00:00Z'))
    const { getByText } = render(
      <ContextAndRouterProvider>
        <Footer />
      </ContextAndRouterProvider>
    )
    expect(getByText(`© 2012 – 2030 Ryan R. Campbell`)).toBeInTheDocument()
  })
  test('should render navigation links', () => {
    const { getAllByRole, getByRole } = render(
      <ContextAndRouterProvider>
        <Footer />
      </ContextAndRouterProvider>
    )
    const links = getAllByRole('link')
    expect(links.length).toBeGreaterThan(0)
    expect(getByRole('link', { name: 'Résumé' })).toHaveAttribute('href', '/resume')
    expect(getByRole('link', { name: 'Read' })).toHaveAttribute('href', 'https://www.r-on-everything.com/')
  })

  test('should display the author and technologist tagline', () => {
    const { getByText } = render(
      <ContextAndRouterProvider>
        <Footer />
      </ContextAndRouterProvider>
    )

    expect(getByText('author & technologist.')).toBeInTheDocument()
    expect(getByText('Keep curious.')).toBeInTheDocument()
  })
})
