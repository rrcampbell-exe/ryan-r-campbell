import { describe, expect, test } from 'vitest'
import { HamburgerMenu } from '../../components'
import { render, fireEvent } from '@testing-library/react'
import ContextAndRouterProvider from '../test-utils'

describe('HamburgerMenu', () => {
  test('default snapshot', () => {
    const { asFragment } = render(
      <ContextAndRouterProvider>
        <HamburgerMenu />
      </ContextAndRouterProvider>
    )
    expect(asFragment()).toMatchSnapshot()
  })
  test('should keep navigation links out of the DOM while closed', () => {
    const { queryByRole } = render(
      <ContextAndRouterProvider>
        <HamburgerMenu />
      </ContextAndRouterProvider>
    )

    expect(queryByRole('navigation', { name: 'Site navigation' })).not.toBeInTheDocument()
  })
  test('shows the primary links in order', () => {
    const { getAllByRole, getByRole } = render(
      <ContextAndRouterProvider>
        <HamburgerMenu />
      </ContextAndRouterProvider>
    )
    fireEvent.click(getByRole('button', { name: 'Open navigation menu' }))
    const links = getAllByRole('link')
    expect(links.map(link => link.textContent)).toEqual(['home', 'books', 'read', 'listen', 'work', 'about', 'contact'])
  })
  test('should show the active link', () => {
    const { getAllByRole, getByRole } = render(
      <ContextAndRouterProvider>
        <HamburgerMenu />
      </ContextAndRouterProvider>
    )
    fireEvent.click(getByRole('button', { name: 'Open navigation menu' }))
    const links = getAllByRole('link')
    const activeLink = links.find(link => link.classList.contains('active'))
    expect(activeLink).toBeInTheDocument()
  })

  test('closes on Escape and returns focus to the menu opener', () => {
    const { getByRole, queryByRole } = render(
      <ContextAndRouterProvider>
        <HamburgerMenu />
      </ContextAndRouterProvider>
    )
    const opener = getByRole('button', { name: 'Open navigation menu' })

    fireEvent.click(opener)
    const navigation = getByRole('navigation', { name: 'Site navigation' })
    fireEvent.keyDown(getByRole('link', { name: 'home' }), { key: 'Escape' })

    expect(queryByRole('navigation', { name: 'Site navigation' })).not.toBeInTheDocument()
    expect(opener).toHaveAttribute('aria-expanded', 'false')
    expect(opener).toHaveFocus()
    expect(navigation).not.toBeInTheDocument()
  })
})
