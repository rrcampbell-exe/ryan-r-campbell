import { describe, expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import AIEnablement from '../../pages/AI/AIEnablement'
import ContextAndRouterProvider from '../test-utils'

describe('AIEnablement', () => {
  test('renders the page heading and core sections', () => {
    render(
      <ContextAndRouterProvider>
        <AIEnablement />
      </ContextAndRouterProvider>
    )

    expect(screen.getByRole('heading', { name: /thoughtful ai enablement begins by looking inward/i })).toBeInTheDocument()
    expect(document.querySelector('.ai-hero img')).toHaveAttribute('src', '/art/compass.webp')
    const essay = screen.getByRole('link', { name: /When Humans Enter the Process Later/ })
    expect(essay).toHaveAttribute('href', 'https://www.r-on-everything.com/p/when-humans-enter-the-process-later')
    expect(essay.querySelector('img')).toHaveAttribute('src', '/art/human-review.webp')
    expect(screen.getByRole('heading', { name: /how organizations position themselves to benefit from ai/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /what good enablement looks like day to day/i })).toBeInTheDocument()
  })

  test('renders the section navigation', () => {
    const { container } = render(
      <ContextAndRouterProvider>
        <AIEnablement />
      </ContextAndRouterProvider>
    )

    const subNav = container.querySelector('.SubNav__desktop-links')

    expect(subNav).toBeInTheDocument()
    expect(subNav.children.length).toBe(6)
  })

  test('renders practical guidance for AI enablement', () => {
    render(
      <ContextAndRouterProvider>
        <AIEnablement />
      </ContextAndRouterProvider>
    )

    expect(screen.getByText(/build a platform, not a pile of demos/i)).toBeInTheDocument()
    expect(screen.getByText(/measure both outcomes and sentiment/i)).toBeInTheDocument()
  })

  test('links to both the AI Hub and adoption story and uses the professional email', () => {
    render(
      <ContextAndRouterProvider>
        <AIEnablement />
      </ContextAndRouterProvider>
    )

    expect(screen.getByRole('link', { name: 'The AI Hub story' })).toHaveAttribute('href', '/work#internal-ai-hub')
    expect(screen.getByRole('link', { name: 'AI adoption research' })).toHaveAttribute('href', '/work#ai-adoption-survey')
    expect(screen.getByRole('link', { name: 'Get in touch →' })).toHaveAttribute('href', '/contact')
  })
})