import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { PageWrapper } from '../../components'
import { BookTitle } from '../../components/Books/BookTitle'
import { forthcomingAuthor, forthcomingBooks } from '../../constants/forthcoming-books'
import { useDocumentTitle, useMetaTags } from '../../hooks'
import { consentText, readerFormBase, signupIssue, sources } from '../../constants/reader-signup'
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

const AdvanceReaders = () => {
  const [params] = useSearchParams()
  const [other, setOther] = useState(false)
  const [issue, setIssue] = useState(null)
  const [pending, setPending] = useState(false)
  const [receipt, setReceipt] = useState(null)
  const sending = useRef(false)
  const formRef = useRef(null)
  const thanks = useRef(null)
  useDocumentTitle(pageTitle)
  useMetaTags(metaTags)

  useEffect(() => {
    if (receipt) thanks.current?.focus()
    if (issue) formRef.current?.querySelector(`[name="${issue[0]}"]`)?.focus()
  }, [issue, receipt])

  const feedback = name => issue?.[0] === name
    ? { 'aria-invalid': true, 'aria-describedby': 'signup-error' }
    : {}

  const submit = async event => {
    event.preventDefault()
    if (sending.current) return
    const form = new FormData(event.currentTarget)
    const signup = {
      firstName: form.get('firstName').trim(),
      email: form.get('email').trim(),
      books: form.getAll('books'),
      source: form.get('source'),
      other: form.get('other')?.trim(),
      consent: form.has('consent'),
      website: form.get('website'),
    }
    const invalid = signupIssue(signup)
    setIssue(invalid)
    if (invalid) return

    sending.current = true
    setPending(true)
    try {
      const response = await fetch('/api/advance-readers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(signup),
        signal: AbortSignal.timeout(18000),
      })
      if (!response.ok || (await response.json()).ok !== true) throw new Error('Unconfirmed signup')
      setReceipt({ firstName: signup.firstName, books: signup.books })
    } catch {
      setIssue(['send', 'I couldn’t confirm your signup. Please try again or use the backup form.'])
    } finally {
      sending.current = false
      setPending(false)
    }
  }

  return (
    <PageWrapper pageTitle='advance readers'>
      <main id='main-content' tabIndex={-1} className='advance-readers'>
        <header>
          <p className='section-label'>Advance readers</p>
          <h1>Read my next book early.</h1>
          <p>I’ve written two books about the way we work. I’d love to know where you see your own workplace in them, and where you think I’ve missed the mark.</p>
          <p>I’ll email you a free copy in both EPUB and PDF as each book becomes available. Feedback and reviews are entirely optional.</p>
          <div className='advance-readers__byline'>
            <img src='/2026-ryan-r-campbell-website-headshot.jpg' alt='' width='56' height='56' />
            {forthcomingAuthor.name}
          </div>
          <Link className='advance-readers__more' to='/books#forthcoming'>Learn more about the books</Link>
        </header>
        {receipt ? (
          <section className='advance-readers__thanks' aria-labelledby='signup-thanks'>
            <h2 ref={thanks} tabIndex={-1} id='signup-thanks'>Thanks, {receipt.firstName}!</h2>
            <p>You’re on the advance reader list for</p>
            <ul>
              {forthcomingBooks.filter(book => receipt.books.includes(book.advanceReaderKey)).map(book =>
                <li key={book.advanceReaderKey}><BookTitle>{book.title}</BookTitle></li>
              )}
            </ul>
            <p>{receipt.books.length > 1
              ? 'I’ll send a separate email with EPUB and PDF links as each book becomes available.'
              : 'I’ll email you the EPUB and PDF links when the book is ready.'}</p>
          </section>
        ) : (
          <form ref={formRef} method='post' onSubmit={submit} noValidate
            onChange={() => setIssue(null)} aria-busy={pending}>
            <fieldset disabled={pending}>
              <legend>Choose one or both books</legend>
              {forthcomingBooks.map(({ title, advanceReaderKey, readerDescription }) => (
                <label key={advanceReaderKey} className='advance-readers__choice'>
                  <input
                    type='checkbox'
                    name='books'
                    value={advanceReaderKey}
                    defaultChecked={params.get('book') === advanceReaderKey}
                    aria-labelledby={advanceReaderKey}
                    aria-invalid={issue?.[0] === 'books'}
                    aria-describedby={issue?.[0] === 'books' ? 'signup-error' : `${advanceReaderKey}-description`}
                  />
                  <span>
                    <span id={advanceReaderKey}><BookTitle>{title}</BookTitle></span>
                    <span id={`${advanceReaderKey}-description`}>{readerDescription}</span>
                  </span>
                </label>
              ))}
            </fieldset>
            <fieldset className='advance-readers__details' disabled={pending} aria-label='Your details'>
              <div className='advance-readers__contact'>
                <label>First name
                  <input name='firstName' autoComplete='given-name' required maxLength={80} {...feedback('firstName')} />
                </label>
                <label>Email address
                  <input type='email' name='email' autoComplete='email' required maxLength={254} {...feedback('email')} />
                </label>
              </div>
              <label>How did you hear about these books? <span>(optional)</span>
                <select name='source' onChange={e => setOther(e.target.value === 'Other')} {...feedback('source')}>
                  <option value=''>Select a source</option>
                  {sources.map(source => <option key={source}>{source}</option>)}
                </select>
              </label>
              {other && <label>Where did you hear about them?
                <input name='other' maxLength={160} required {...feedback('other')} />
              </label>}
              <label className='advance-readers__consent'>
                <input type='checkbox' name='consent' required {...feedback('consent')} />
                {consentText}
              </label>
              <label hidden>Leave blank<input name='website' tabIndex={-1} autoComplete='off' /></label>
            </fieldset>
            {issue && <p role='alert' id='signup-error'>{issue[1]} {issue[0] === 'send' &&
              <a href={readerFormBase + '/viewform'}>Open Google Forms</a>}</p>}
            <button className='btn-primary' name='send' type='submit' disabled={pending}>
              {pending ? 'Signing you up…' : 'Sign me up'}
            </button>
            <p className='advance-readers__note'>This won’t sign you up for my newsletter.</p>
          </form>
        )}
      </main>
    </PageWrapper>
  )
}

export default AdvanceReaders
