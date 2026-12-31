import IllustratedLink from '../IllustratedLink/IllustratedLink'
import { BookText, BookTitle } from './BookTitle'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { forthcomingBooks } from '../../constants/forthcoming-books'
import { SUBSCRIBE } from '../../constants/site'
import './ForthcomingBooks.scss'

const ForthcomingBooks = ({ showGoodreads = false }) => {
  const sharedStatus = forthcomingBooks.every(book => book.status === forthcomingBooks[0].status)

  return (
    <section id='forthcoming' className='forthcoming' aria-labelledby='forthcoming-title'>
      <p className='section-label'>{sharedStatus ? forthcomingBooks[0].status : 'Forthcoming nonfiction'}</p>
      <h2 id='forthcoming-title'>Two books about the way we work.</h2>
      <div className='forthcoming__titles'>
        {forthcomingBooks.map(({ title, status, description, cover, companion, relatedReading, href, goodreadsUrl }) => (
          <article key={title}>
            <div className='forthcoming__summary'>
              {cover && <img src={cover} alt='' loading='lazy' />}
              {!sharedStatus && <p className='section-label'>{status}</p>}
              <h3><BookTitle>{href?.startsWith('/') && !href.startsWith('//')
                ? <Link to={href}>{title}</Link>
                : href ? <a href={href}>{title}</a> : title}</BookTitle></h3>
              <p><BookText>{description}</BookText></p>
              {relatedReading && <a href={relatedReading}>Read the related essay →</a>}
            </div>
            {companion && <IllustratedLink label='Interactive companion' {...companion} />}
            {showGoodreads && goodreadsUrl && (
              <a className='btn-secondary' href={goodreadsUrl} aria-label={`Add to Goodreads — ${title}`}>Add to Goodreads</a>
            )}
          </article>
        ))}
      </div>
      <div className='forthcoming__actions'>
        <Link className='btn-primary' to='/advance-readers'>Become an advance reader</Link>
        <a className='btn-secondary' href={SUBSCRIBE}>Get publication updates through R: On Everything</a>
      </div>
    </section>
  )
}

ForthcomingBooks.propTypes = {
  showGoodreads: PropTypes.bool,
}

export default ForthcomingBooks
