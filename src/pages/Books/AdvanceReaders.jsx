import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { PageWrapper } from '../../components'
import { BookTitle } from '../../components/Books/BookTitle'
import { forthcomingAuthor, forthcomingBooks } from '../../constants/forthcoming-books'
import { useDocumentTitle, useMetaTags } from '../../hooks'
import './AdvanceReaders.scss'

const pageTitle = `Advance readers | ${forthcomingAuthor.name}`
const description = 'Sign up to read one or both of Ryan R. Campbell’s forthcoming books for free in EPUB and PDF before publication.'
const metaTags = [
  { type: 'name', name: 'description', content: description },
  { type: 'property', name: 'og:title', content: pageTitle },
  { type: 'property', name: 'og:description', content: description },
  { type: 'property', name: 'og:url', content: 'https://www.ryanrcampbell.com/advance-readers' },
  { type: 'property', name: 'og:type', content: 'website' },
]

// Google Forms uses the same entry ID for each checked title in a prefilled link.
const readerForm = 'https://docs.google.com/forms/d/e/1FAIpQLSf4z9uC1LqK2ch_VKPTjoo4TIzV7YMuoeuc4gPdChJ50JMLmQ/viewform'
const bookField = 'entry.531932993'

const AdvanceReaders = () => {
  const [params] = useSearchParams()
  const [showError, setShowError] = useState(false)
  useDocumentTitle(pageTitle)
  useMetaTags(metaTags)

  const checkSelection = event => {
    const form = event.currentTarget
    if (!new FormData(form).has(bookField)) {
      event.preventDefault()
      setShowError(true)
      form.querySelector('input[type="checkbox"]').focus()
    }
  }

  return (
    <PageWrapper pageTitle='advance readers'>
      <main id='main-content' tabIndex={-1} className='advance-readers'>
        <header>
          <p className='section-label'>Advance readers</p>
          <h1>Read my next book early.</h1>
          <p>I’ve written two books about the way we work. I’d love to know where you see your own workplace in them, and where you think I’ve missed the mark.</p>
          <p>I’ll email you a free digital copy in both EPUB and PDF as each book becomes available. Feedback and reviews are entirely optional.</p>
          <div className='advance-readers__byline'>
            <img src='/2026-ryan-r-campbell-website-headshot.jpg' alt='' width='56' height='56' />
            {forthcomingAuthor.name}
          </div>
        </header>
        <form method='get' action={readerForm} onSubmit={checkSelection} onChange={() => setShowError(false)}>
          <input type='hidden' name='usp' value='pp_url' />
          <fieldset>
            <legend>Choose one or both books</legend>
            {forthcomingBooks.map(({ title, advanceReaderKey, readerDescription }) => (
              <label key={advanceReaderKey} className='advance-readers__choice'>
                <input
                  type='checkbox'
                  name={bookField}
                  value={title}
                  defaultChecked={params.get('book') === advanceReaderKey}
                  aria-labelledby={advanceReaderKey}
                  aria-describedby={`${advanceReaderKey}-description`}
                />
                <span>
                  <span id={advanceReaderKey}><BookTitle>{title}</BookTitle></span>
                  <span id={`${advanceReaderKey}-description`}>{readerDescription}</span>
                </span>
              </label>
            ))}
          </fieldset>
          {showError && <p role='alert'>Choose at least one book to continue.</p>}
          <button className='btn-primary' type='submit'>Continue to Google Forms <span aria-hidden='true'>→</span></button>
          <p className='advance-readers__note'>Enter your first name and email on the next page. I’ll follow up once per book around publication. This won’t sign you up for my newsletter.</p>
          <Link to='/books#forthcoming'>Learn more about the books</Link>
        </form>
      </main>
    </PageWrapper>
  )
}

export default AdvanceReaders
