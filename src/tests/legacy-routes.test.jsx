import ReactDOM from 'react-dom/client'
import { render, screen } from '@testing-library/react'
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
