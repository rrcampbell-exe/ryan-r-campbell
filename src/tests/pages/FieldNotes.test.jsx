import { afterEach, expect, test, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import ContextAndRouterProvider from '../test-utils'
import FieldNotes from '../../pages/FieldNotes/FieldNotes'

afterEach(() => vi.useRealTimers())

function renderNotes () {
  render(
    <ContextAndRouterProvider>
      <FieldNotes />
    </ContextAndRouterProvider>
  )
}

test('pairs the community worksheet with both essays', () => {
  renderNotes()
  expect(screen.getByRole('heading', { level: 1, name: 'Field Notes' })).toBeInTheDocument()
  const note = within(screen.getByRole('heading', { name: 'Did the fix work?' }).closest('article'))
  const download = note.getByRole('link', { name: /Download worksheet/ })
  expect(download).toHaveAttribute('download')
  expect(download).toHaveAttribute('href', '/downloads/did-the-fix-work.pdf')
  expect(note.getByRole('link', { name: 'How Do You Unsubscribe From Truck Traffic?' }))
    .toHaveAttribute('href', 'https://www.r-on-everything.com/p/openai-saline-data-center')
  expect(note.getByRole('link', { name: 'Before You Call Someone Resistant to Change' }))
    .toHaveAttribute('href', 'https://www.r-on-everything.com/p/the-abcs-of-leading-people-through')
})

test('offers both inventory formats and the related essay before the podcast release', () => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date('2027-01-07T08:09:59Z'))
  renderNotes()
  const note = within(screen.getByRole('heading', { name: 'A personal attention inventory' }).closest('article'))
  const worksheet = note.getByRole('link', { name: /Download worksheet/ })
  const mobile = note.getByRole('link', { name: /Download mobile edition/ })
  expect(worksheet).toHaveAttribute('download')
  expect(worksheet).toHaveAttribute('href', '/downloads/attention-inventory.pdf')
  expect(mobile).toHaveAttribute('download')
  expect(mobile).toHaveAttribute('href', '/downloads/attention-inventory-mobile.pdf')
  expect(note.getByRole('link', { name: 'When Humans Enter the Process Later' }))
    .toHaveAttribute('href', 'https://www.r-on-everything.com/p/when-humans-enter-the-process-later')
  expect(note.getByText('January 7, 2027')).toBeInTheDocument()
  expect(note.queryByRole('link', { name: /Who Owns Your Attention/ })).not.toBeInTheDocument()
})

test('links directly to the episode at its scheduled Central release time', () => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date('2027-01-07T08:10:00Z'))
  renderNotes()
  expect(screen.getByRole('link', { name: /Who Owns Your Attention/ }))
    .toHaveAttribute('href', 'https://pnc.st/s/r-on-everything/a8df2bc8/who-owns-your-attention-')
})
