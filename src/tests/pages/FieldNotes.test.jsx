import { expect, test } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import ContextAndRouterProvider from '../test-utils'
import FieldNotes from '../../pages/FieldNotes/FieldNotes'

test('pairs the downloadable worksheet with its original essay', () => {
  render(
    <ContextAndRouterProvider>
      <FieldNotes />
    </ContextAndRouterProvider>
  )
  expect(screen.getByRole('heading', { level: 1, name: 'Field Notes' })).toBeInTheDocument()
  const note = within(screen.getByRole('heading', { name: 'Did the fix work?' }).closest('article'))
  const download = note.getByRole('link', { name: /Download worksheet/ })
  expect(download).toHaveAttribute('download')
  expect(download).toHaveAttribute('href', '/downloads/did-the-fix-work.pdf')
  expect(note.getByRole('link', { name: 'How Do You Unsubscribe From Truck Traffic?' }))
    .toHaveAttribute('href', 'https://www.r-on-everything.com/p/openai-saline-data-center')
})
