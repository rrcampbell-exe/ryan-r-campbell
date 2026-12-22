import { ShortStory, LongStory } from '../../pages/About/AboutContents'
import { describe, expect, test, vi } from 'vitest'
import { render } from '@testing-library/react'
import ContextAndRouterProvider from '../test-utils'

describe('AboutContents', () => {
  test('should render ShortStory', () => {
    const { getByTestId } = render(
      <ContextAndRouterProvider>
        <ShortStory onSelectStory={vi.fn()} />
      </ContextAndRouterProvider>
    )

    const shortStory = getByTestId('short-story')
    expect(shortStory.querySelector('a[href="/books"]')).toBeInTheDocument()
    expect(shortStory.querySelector('a[href="/podcasts#writescast-network"]')).toBeInTheDocument()
  })
  test('ShortStory default snapshot', () => {
    const { asFragment } = render(
      <ContextAndRouterProvider>
        <ShortStory onSelectStory={vi.fn()} />
      </ContextAndRouterProvider>
    )
    expect(asFragment()).toMatchSnapshot()
  })

  test('should render LongStory', () => {
    const { getByTestId } = render(
      <ContextAndRouterProvider>
        <LongStory />
      </ContextAndRouterProvider>
    )

    const longStory = getByTestId('long-story')
    expect(longStory.querySelector('a[href="/work#software-and-product"]')).toBeInTheDocument()
    expect(longStory.querySelector('a[href="/podcasts#writescast-network"]')).toBeInTheDocument()
  })
  test('LongStory default snapshot', () => {
    const { asFragment } = render(
      <ContextAndRouterProvider>
        <LongStory />
      </ContextAndRouterProvider>
    )
    expect(asFragment()).toMatchSnapshot()
  })
})