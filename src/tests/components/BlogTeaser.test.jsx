import { afterEach, describe, expect, test, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import ContextAndRouterProvider from '../test-utils'
import { BlogTeaser } from '../../components'

const feedPosts = [
  {
    id: 'latest-post',
    date: '2026-10-22T14:04:33.000Z',
    link: 'https://www.r-on-everything.com/p/latest-post',
    title: { rendered: 'Latest essay' },
    excerpt: { rendered: 'The latest essay excerpt.' }
  },
  {
    id: 'previous-post',
    date: '2026-10-08T14:07:06.000Z',
    link: 'https://www.r-on-everything.com/p/previous-post',
    title: { rendered: 'Previous essay' },
    excerpt: { rendered: 'The previous essay excerpt.' }
  }
]

const renderTeaser = (props = {}) =>
  render(
    <ContextAndRouterProvider>
      <BlogTeaser isGeneralLandingPage postsQtyToDisplay={2} {...props} />
    </ContextAndRouterProvider>
  )

describe('BlogTeaser', () => {
  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  test('shows an accessible, content-shaped skeleton while loading', () => {
    vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})))

    const { container } = renderTeaser({ isGeneralLandingPage: false })

    expect(screen.getByRole('status')).toHaveTextContent('Loading latest essays...')

    const skeletons = container.querySelectorAll('.content-post--skeleton')
    expect(skeletons).toHaveLength(2)
    expect(skeletons[0]).toHaveAttribute('aria-hidden', 'true')
    expect(skeletons[0].querySelector('.content-post-skeleton__title')).toBeInTheDocument()
    expect(skeletons[0].querySelector('.content-post-skeleton__date')).toBeInTheDocument()
    expect(skeletons[0].querySelectorAll('.content-post-skeleton__line')).toHaveLength(7)
  })

  test('renders the latest posts returned by the feed API', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => feedPosts
    }))

    renderTeaser()

    expect(await screen.findByRole('heading', { name: 'Latest essay' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Previous essay' })).toBeInTheDocument()
    expect(screen.getByText('The latest essay excerpt.')).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Read the essay' })[0]).toHaveAttribute('href', feedPosts[0].link)
    expect(fetch).toHaveBeenCalledWith('/api/latest-posts')
  })

  test('marks both book titles in plain feed text and leaves ordinary phrases alone', async () => {
    const title = 'Introducing Make AI Earn Its Place'
    const excerpt = 'After The Cosmically Conscious Corporation, I wrote Make AI Earn Its Place. How can we make AI earn its place?'
    vi.stubGlobal('fetch', async () => ({
      ok: true,
      json: async () => [{ ...feedPosts[0], title: { rendered: title }, excerpt: { rendered: excerpt } }]
    }))
    const { container } = renderTeaser()
    const heading = await screen.findByRole('heading', { name: title })
    expect(heading.querySelector('cite')).toHaveTextContent('Make AI Earn Its Place')
    expect(container.querySelector('.content-post p')).toHaveTextContent(excerpt)
    expect([...container.querySelectorAll('p cite')].map(el => el.textContent)).toEqual([
      'The Cosmically Conscious Corporation', 'Make AI Earn Its Place'
    ])
  })

  test('reports the latest feed permalink to its parent', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => feedPosts
    }))
    const onLatestPostChange = vi.fn()

    renderTeaser({ onLatestPostChange })

    await screen.findByRole('heading', { name: 'Latest essay' })
    await waitFor(() => expect(onLatestPostChange).toHaveBeenLastCalledWith(feedPosts[0].link))
  })

  test('limits displayed posts to the requested quantity', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => feedPosts
    }))

    renderTeaser({ postsQtyToDisplay: 1 })

    expect(await screen.findByRole('heading', { name: 'Latest essay' })).toBeInTheDocument()
    await waitFor(() => expect(screen.queryByRole('heading', { name: 'Previous essay' })).not.toBeInTheDocument())
  })

  test('shows an error with a Substack link when the feed request fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }))

    renderTeaser()

    expect(await screen.findByRole('alert')).toHaveTextContent('Latest essays are unavailable right now.')
    expect(screen.getByRole('link', { name: 'Browse the Substack archive.' })).toHaveAttribute('href', 'https://www.r-on-everything.com/')
  })
})

describe('Essay artwork', () => {
  afterEach(() => vi.unstubAllGlobals())

  test('uses the feed artwork and keeps both stories readable when art is absent or fails', async () => {
    const image = 'https://substackcdn.com/latest.png'
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [{ ...feedPosts[0], image }, feedPosts[1]]
    }))
    const { container } = renderTeaser()
    await screen.findByRole('heading', { name: 'Latest essay' })
    const pictures = container.querySelectorAll('img')
    expect(pictures).toHaveLength(1)
    expect(pictures[0]).toHaveAttribute('src', image)
    expect(pictures[0]).toHaveAttribute('alt', '')
    fireEvent.error(pictures[0])
    expect(pictures[0]).not.toBeVisible()
    expect(screen.getAllByRole('link', { name: 'Read the essay' }).map(a => a.href))
      .toEqual(feedPosts.map(post => post.link))
  })

  test('pairs an illustration with its essay and falls back to the original feed image', async () => {
    const image = 'https://substackcdn.com/essay.jpg'
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [
        { ...feedPosts[0], slug: 'how-do-you-turn-someone-you-know', image },
        { ...feedPosts[1], slug: 'when-humans-enter-the-process-later' },
      ],
    }))
    const { container } = renderTeaser()
    await screen.findByRole('heading', { name: 'Latest essay' })
    const [first, second] = container.querySelectorAll('img')
    expect(first.src).toContain('Friendship_Episode-Art.jpg')
    expect(second).toHaveAttribute('src', '/art/human-review.webp')
    fireEvent.error(first)
    expect(first).toHaveAttribute('src', image)
    expect(first).toBeVisible()
    fireEvent.error(first)
    expect(first).not.toBeVisible()
  })

  test('keeps the archive available when no essays qualify', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => [] }))
    renderTeaser()
    expect(await screen.findByRole('link', { name: 'Browse the Substack archive.' })).toBeVisible()
  })
})
