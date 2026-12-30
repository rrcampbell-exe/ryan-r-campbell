import GeneralLanding from '../../pages/Landing/GeneralLanding'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import ContextAndRouterProvider from '../test-utils'

// Static layout tests keep the feed pending. Feed tests supply their own responses.
beforeEach(() => vi.stubGlobal('fetch', () => new Promise(() => {})))
afterEach(() => vi.unstubAllGlobals())

describe('GeneralLanding', () => {
  test('default snapshot', () => {
    vi.setSystemTime(new Date('2026-06-01T12:00:00Z')) // Stable copyright year
    const generalLanding = render(
      <ContextAndRouterProvider>
        <GeneralLanding />
      </ContextAndRouterProvider>
    )
    expect(generalLanding).toMatchSnapshot()
  })

  test('should render a header nav with site sections', () => {
    const { container } = render(
      <ContextAndRouterProvider>
        <GeneralLanding />
      </ContextAndRouterProvider>
    )

    const headerNav = container.querySelector('.header-nav')

    expect(headerNav).toBeInTheDocument()
    expect(headerNav.children.length).toBeGreaterThanOrEqual(4)
  })

  test('should render a hero section', () => {
    const { container } = render(
      <ContextAndRouterProvider>
        <GeneralLanding />
      </ContextAndRouterProvider>
    )

    const hero = container.querySelector('.editorial-hero')

    expect(hero).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'R: On Everything' })).toContainElement(screen.getByAltText('R: On Everything'))
    expect(screen.getByTitle('R: On Everything podcast player')).toHaveAttribute('src', expect.stringContaining('color.primary=%230D1B2E'))
  })

  test('should reserve the hero image with intrinsic dimensions', () => {
    render(
      <ContextAndRouterProvider>
        <GeneralLanding />
      </ContextAndRouterProvider>
    )

    const heroImage = screen.getByAltText('Portrait of Ryan R. Campbell')

    expect(heroImage).toHaveAttribute('width', '1199')
    expect(heroImage).toHaveAttribute('height', '1312')
  })

  test('uses the latest essay permalink in the editorial hero and prioritizes books', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [{
        id: 'latest',
        title: { rendered: 'Latest essay' },
        excerpt: { rendered: 'Latest excerpt' },
        link: 'https://www.r-on-everything.com/p/latest-essay',
      }],
    }))

    const { container } = render(
      <ContextAndRouterProvider>
        <GeneralLanding />
      </ContextAndRouterProvider>
    )
    await screen.findByRole('link', { name: 'Read my latest essay' })

    expect(screen.getByRole('heading', { name: 'Ryan R. Campbell', level: 1 })).toBeInTheDocument()
    expect(screen.getByText('Author & Technologist')).toBeInTheDocument()
    expect(screen.getByText("I'm an author and technologist exploring work, creativity, and the strange business of being human.")).toBeInTheDocument()

    const heroLinks = Array.from(container.querySelectorAll('.editorial-hero__actions a'))
    expect(heroLinks.map((link) => link.textContent.trim())).toEqual([
      'Explore my books',
      'Listen to the podcast',
      'Read my latest essay',
    ])
    await waitFor(() => {
      expect(heroLinks[2]).toHaveAttribute('href', 'https://www.r-on-everything.com/p/latest-essay')
    })
    expect(heroLinks.map((link) => link.getAttribute('href'))).toEqual([
      '/books',
      '/podcasts',
      'https://www.r-on-everything.com/p/latest-essay',
    ])
    expect(heroLinks[2]).toHaveAttribute('target', '_blank')
    expect(heroLinks[2]).toHaveAttribute('rel', 'noopener noreferrer')

    const headerNav = within(container.querySelector('.header-nav'))
    expect(headerNav.queryByRole('link', { name: 'résumé' })).not.toBeInTheDocument()
    expect(headerNav.getByRole('link', { name: 'contact' })).toHaveAttribute('href', '/contact')
    expect(screen.getByRole('link', { name: 'Financial software migration →' })).toHaveAttribute('href', '/work#money-movement-application-migration')
    expect(screen.getByRole('link', { name: 'AI adoption research →' })).toHaveAttribute('href', '/work#ai-adoption-survey')
    expect(screen.getByRole('link', { name: 'Independent projects →' })).toHaveAttribute('href', '/work#public-projects')
  })

  test('keeps a single Substack archive action when the feed is unavailable', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }))

    const { container } = render(
      <ContextAndRouterProvider>
        <GeneralLanding />
      </ContextAndRouterProvider>
    )

    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent('Latest essays are unavailable right now.')
    expect(within(alert).queryByRole('link')).not.toBeInTheDocument()

    const archiveLinks = container.querySelectorAll('.editorial-writing a[href="https://www.r-on-everything.com/"]')
    expect(archiveLinks).toHaveLength(1)
    const archiveLink = archiveLinks[0]
    expect(archiveLink).toHaveTextContent('Browse all essays →')
    const fieldNotes = screen.getByRole('link', { name: 'Browse Field Notes →' })
    expect(fieldNotes).toHaveAttribute('href', '/field-notes')
    expect(archiveLink.nextElementSibling).toBe(fieldNotes)
  })

  test('should render correct number of teasers', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [
        { id: 'latest', title: { rendered: 'Latest essay' }, excerpt: { rendered: 'Latest excerpt' }, link: 'https://www.r-on-everything.com/p/latest' },
        { id: 'previous', title: { rendered: 'Previous essay' }, excerpt: { rendered: 'Previous excerpt' }, link: 'https://www.r-on-everything.com/p/previous' }
      ]
    }))

    const { container } = render(
      <ContextAndRouterProvider>
        <GeneralLanding />
      </ContextAndRouterProvider>
    )

    await waitFor(() => {
      const teasers = container.querySelectorAll('.content-post > a')
      expect(teasers.length).toBe(2)
      // The parent link updates after the feed has rendered.
      expect(screen.getByRole('link', { name: 'Read my latest essay' })).toHaveAttribute(
        'href',
        'https://www.r-on-everything.com/p/latest'
      )
    })
  })

  test('should render a link to GitHub', () => {
    const { getAllByRole } = render(
      <ContextAndRouterProvider>
        <GeneralLanding />
      </ContextAndRouterProvider>
    )

    const links = getAllByRole('link')
    const githubLink = links.find(l => l.href.includes('github.com'))
    expect(githubLink).toBeInTheDocument()
  })

  test('should surface the AI page in navigation', () => {
    render(
      <ContextAndRouterProvider>
        <GeneralLanding />
      </ContextAndRouterProvider>
    )

    const aiLinks = screen.getAllByRole('link', { name: 'AI Philosophy' })
    expect(aiLinks.length).toBeGreaterThanOrEqual(1)
    expect(aiLinks.every((link) => link.getAttribute('href') === '/ai')).toBe(true)
  })
})
