import { Link } from 'react-router-dom'
import { forthcomingBooks } from '../../constants/forthcoming-books'
import { SUBSCRIBE } from '../../constants/site'
import './ForthcomingBooks.scss'

const ForthcomingBooks = () => {
  const sharedStatus = forthcomingBooks.every(book => book.status === forthcomingBooks[0].status)

  return (
    <section id='forthcoming' className='forthcoming' aria-labelledby='forthcoming-title'>
      <p className='section-label'>{sharedStatus ? forthcomingBooks[0].status : 'Forthcoming nonfiction'}</p>
      <h2 id='forthcoming-title'>Two books about the way we work.</h2>
      <div className='forthcoming__titles'>
        {forthcomingBooks.map(({ title, status, description, cover, relatedReading, href }) => (
          <article key={title}>
            {cover && <img src={cover} alt='' loading='lazy' />}
            {!sharedStatus && <p className='section-label'>{status}</p>}
            <h3><cite>{href?.startsWith('/') && !href.startsWith('//')
              ? <Link to={href}>{title}</Link>
              : href ? <a href={href}>{title}</a> : title}</cite></h3>
            <p>{description}</p>
            {relatedReading && <a href={relatedReading}>Read the related essay →</a>}
          </article>
        ))}
      </div>
      <a className='btn-secondary' href={SUBSCRIBE}>Get publication updates through R: On Everything</a>
    </section>
  )
}

export default ForthcomingBooks
