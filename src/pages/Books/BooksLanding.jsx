import { PUBLICATION } from '../../constants/site'
import ForthcomingBooks from '../../components/Books/ForthcomingBooks'
import { SubNav, Reviews, PageWrapper } from '../../components'
import { books, featuredIn, awards } from '../../constants'
import Tilt from 'react-parallax-tilt'
import { useDocumentTitle } from '../../hooks'

const BooksLanding = () => {
  useDocumentTitle('Books | Ryan R. Campbell')

  const sections = ['forthcoming', 'published-fiction', ...books.map(book => book.id), 'featured-in', 'awards']

  return (
    <PageWrapper pageTitle='international book awards finalist'>
      <SubNav sections={sections} />
      <main id='main-content' tabIndex={-1} className='Books-landing'>
        <header className='books-page-heading'>
          <h1>Books</h1>
        </header>
        <ForthcomingBooks showGoodreads />
        <h2 id='published-fiction'>Published fiction</h2>
        {books.map((book) => (
          <div key={book.id}>
            <div id={book.id} className='section-wrapper book-section'>
                {book.cover && <div className='book-wrapper'>
                  <div
                    className='book-cover-frame'
                    style={book.coverWidth && book.coverHeight
                      ? { aspectRatio: `${book.coverWidth} / ${book.coverHeight}` }
                      : undefined}
                  >
                    <Tilt
                      className='book-cover-tilt'
                      glareEnable={true}
                      perspective={2000}
                      glareMaxOpacity={0.45}
                      scale={1.05}
                      transitionSpeed={1000}
                    >
                      <img
                        className='book-cover'
                        src={book.cover}
                        alt={book.alt}
                        width={book.coverWidth}
                        height={book.coverHeight}
                      />
                    </Tilt>
                  </div>
                </div>}
              <div className='section-wrapper book-metadata'>
                <h2 className='book-title'><i>{book.title}</i></h2>
                <p className='book-genre'>{book.genre}</p>
                <p><i>{book.shortPromoDescription}</i></p>
                <p>{book.fullDescription.paragraphOne}</p>
                {book.fullDescription.paragraphTwo && <p>{book.fullDescription.paragraphTwo}</p>}
                {book.disclaimer && <p><em>{book.disclaimer}</em></p>}
                <div className='book-cta-button-container'>
                  {book.readMoreLink && <button data-testid={book.id} onClick={() => window.open(`${book.readMoreLink}`, '_blank')}>Read a sample</button>}
                  {book.buyLink && <button data-testid={book.buyLink} onClick={() => window.open(`${book.buyLink}`, '_blank')}>Buy this book</button>}
                  {book.disclaimer && <button data-testid={`${book.id}-disclaimer`} onClick={() => window.open(PUBLICATION + 'p/what-happened-to-the-empathy-series', '_blank')}>Learn more</button>}
                </div>
              </div>
            </div>
            <Reviews selectReviews bookIdToDisplay={book.id} shadowBg id='reviews' />
          </div>
        ))}
        <div id='featured-in' className='section-wrapper'>
          <h2>featured in</h2>
          <div className='featured-img-container'>
            {featuredIn.map((feature) => (
              <div className={`featured-img ${feature.className} grow-on-hover`} key={feature.alt}>
                <a data-testid={feature.link} href={feature.link} target='_blank' rel='noopener noreferrer'>
                  <img src={feature.src} alt={feature.alt}/>
                </a>
              </div>
            ))}
          </div>
        </div>
        <div id='awards' className='section-wrapper section-band'>
          <h2>awards</h2>
          <div className='featured-img-container'>
            {awards.map((award) => (
              <div className={`featured-img ${award.className} grow-on-hover`} key={award.alt}>
                <a data-testid={award.link} href={award.link} target='_blank' rel='noopener noreferrer'>
                  <img src={award.src} alt={award.alt}/>
                </a>
              </div>
            ))}
          </div>
        </div>
      </main>
    </PageWrapper>
  )
}

export default BooksLanding
