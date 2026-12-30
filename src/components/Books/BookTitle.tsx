import type { ReactNode } from 'react'
import { forthcomingBooks } from '../../constants/forthcoming-books'

export function BookTitle({ children }: { children: ReactNode }) {
  return <cite className='book-citation'>{children}</cite>
}

// Match complete, capitalized titles in plain text. Keep metadata and feed data as strings.
const titles = forthcomingBooks.map(({ title }) => title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
const titlePattern = new RegExp('\\b(' + titles.join('|') + ')\\b')

export function BookText({ children }: { children: string }) {
  return children.split(titlePattern).map((part, index) =>
    index % 2 ? <BookTitle key={index}>{part}</BookTitle> : part
  )
}
