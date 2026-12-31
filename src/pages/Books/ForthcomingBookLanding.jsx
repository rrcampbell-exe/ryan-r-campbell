import IllustratedLink from '../../components/IllustratedLink/IllustratedLink'
import { BookText, BookTitle } from '../../components/Books/BookTitle'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'
import { PageWrapper } from '../../components'
import { forthcomingAuthor, forthcomingBooks } from '../../constants/forthcoming-books'
import { SUBSCRIBE } from '../../constants/site'
import { useDocumentTitle, useMetaTags } from '../../hooks'
import './ForthcomingBookLanding.css'

const ForthcomingBookLanding = ({ book }) => {
  const pageTitle = `${book.title} | ${forthcomingAuthor.name}`
  const metaTags = useMemo(() => [
    { type: 'name', name: 'description', content: book.description },
    { type: 'property', name: 'og:title', content: pageTitle },
    { type: 'property', name: 'og:description', content: book.description },
    { type: 'property', name: 'og:url', content: `https://www.ryanrcampbell.com${book.href}` },
    { type: 'property', name: 'og:type', content: 'book' },
    { type: 'property', name: 'twitter:title', content: pageTitle },
    { type: 'property', name: 'twitter:description', content: book.description },
  ], [book, pageTitle])
  useDocumentTitle(pageTitle)
  useMetaTags(metaTags)

  const [hook, ...paragraphs] = book.fullDescription
  const companionBooks = forthcomingBooks.filter(other => other.href && other.href !== book.href)

  return (
    <PageWrapper pageTitle='forthcoming nonfiction'>
      <main id='main-content' tabIndex={-1} className='forthcoming-book'>
        <nav aria-label='Book navigation' className='forthcoming-book__back'>
          <Link to='/books#forthcoming'>← All books</Link>
        </nav>
        <header className='forthcoming-book__hero'>
          <div className='forthcoming-book__hero-copy'>
            <p className='section-label'>Forthcoming nonfiction</p>
            <h1><BookTitle>{book.title}</BookTitle></h1>
            <p className='forthcoming-book__byline'>By {forthcomingAuthor.name}</p>
            <p className='forthcoming-book__hook'><BookText>{hook}</BookText></p>
            <div className='forthcoming-book__actions'>
              <Link className='btn-primary' to={`/advance-readers?book=${book.advanceReaderKey}`}>Read an advance copy</Link>
              {book.goodreadsUrl && <a className='btn-secondary' href={book.goodreadsUrl}>Add to Goodreads</a>}
            </div>
            <p className='forthcoming-book__note'>
              <a className='forthcoming-book__text-link' href={SUBSCRIBE}>Get publication updates</a> through R: On Everything.
            </p>
            {book.relatedReading && <a className='forthcoming-book__text-link' href={book.relatedReading}>Read the related essay →</a>}
          </div>
          <aside className='forthcoming-book__details' aria-labelledby='publication-details'>
            {book.cover && <img src={book.cover} alt={`Cover of ${book.title}`} className='forthcoming-book__cover' />}
            <h2 id='publication-details'>Publication details</h2>
            <dl>
              <div><dt>Status</dt><dd>{book.status}</dd></div>
              <div><dt>Genre</dt><dd>{book.genre}</dd></div>
              <div><dt>Planned formats</dt><dd>{book.formats}</dd></div>
            </dl>
          </aside>
        </header>
        <section className='forthcoming-book__section' aria-labelledby='about-book'>
          <h2 id='about-book'>About the book</h2>
          <div className='forthcoming-book__prose'>
            {paragraphs.map(paragraph => <p key={paragraph}><BookText>{paragraph}</BookText></p>)}
          </div>
        </section>
        {book.companion && <IllustratedLink label='Interactive companion' {...book.companion} />}
        <section className='forthcoming-book__section forthcoming-book__author' aria-labelledby='about-author'>
          <h2 id='about-author'>About the author</h2>
          <div className='forthcoming-book__author-content'>
            <img src='/2026-ryan-r-campbell-website-headshot.jpg' alt='Portrait of Ryan R. Campbell' width='1199' height='1312' loading='lazy' />
            <div className='forthcoming-book__prose'>
              <p>{forthcomingAuthor.bio}</p>
              <Link to='/about' className='forthcoming-book__text-link'>More about Ryan →</Link>
            </div>
          </div>
        </section>
        {companionBooks.length > 0 && (
          <section className='forthcoming-book__section forthcoming-book__related' aria-labelledby='also-forthcoming'>
            <h2 id='also-forthcoming'>Also forthcoming</h2>
            {companionBooks.map(other => (
              <article key={other.href}>
                <h3><Link to={other.href}><BookTitle>{other.title}</BookTitle></Link></h3>
                <p><BookText>{other.description}</BookText></p>
              </article>
            ))}
          </section>
        )}
      </main>
    </PageWrapper>
  )
}

ForthcomingBookLanding.propTypes = {
  book: PropTypes.shape({
    title: PropTypes.string.isRequired,
    href: PropTypes.string.isRequired,
    advanceReaderKey: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
    genre: PropTypes.string.isRequired,
    formats: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    fullDescription: PropTypes.arrayOf(PropTypes.string).isRequired,
    cover: PropTypes.string,
    goodreadsUrl: PropTypes.string,
    companion: PropTypes.shape({
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
      action: PropTypes.string.isRequired,
      image: PropTypes.string.isRequired,
      imageHeight: PropTypes.number.isRequired,
    }),
    relatedReading: PropTypes.string,
  }).isRequired,
}

export default ForthcomingBookLanding
