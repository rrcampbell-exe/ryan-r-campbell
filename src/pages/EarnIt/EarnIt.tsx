import { BookTitle } from '../../components/Books/BookTitle'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { PageWrapper } from '../../components'
import { collectionPath, exercises, fridayByNoon } from '../../constants/earnit'
import { useDocumentTitle, useMetaTags } from '../../hooks'
import '../FridayByNoon/FridayByNoon.css'
import './EarnIt.css'

const title = 'Interactive exercises | Make AI Earn Its Place | Ryan R. Campbell'
const description = 'Put your judgment to work in short, interactive workplace exercises from Make AI Earn Its Place. Make a decision with AI and see how it plays out.'
const metaTags = [
  { type: 'name', name: 'description', content: description },
  { type: 'property', name: 'og:title', content: title },
  { type: 'property', name: 'og:description', content: description },
  { type: 'property', name: 'og:url', content: 'https://www.ryanrcampbell.com' + collectionPath },
  { type: 'name', name: 'twitter:title', content: title },
  { type: 'name', name: 'twitter:description', content: description },
]

function Collection({ search }: { search: string }) {
  useDocumentTitle(title)
  useMetaTags(metaTags)
  return (
    <PageWrapper pageTitle='Books'>
      <main id='main-content' className='friday earnit' tabIndex={-1}>
        <header className='friday-invitation'>
          <div className='earnit-links'>
            <Link className='section-label' to='/books/make-ai-earn-its-place'><BookTitle>Make AI Earn Its Place</BookTitle></Link>
            <Link className='earnit-jump' to={{ search, hash: '#exercises' }}>
              Exercises <ArrowDown size={16} aria-hidden='true' />
            </Link>
          </div>
          <h1>Put your judgment to work.</h1>
          <img className='earnit-illustration' src='/art/earn-it.webp' width='1120' height='600' alt='' />
          <p>I could spend plenty of time telling you how using AI might influence the decisions you make at work.</p>
          <p>In fact, I wrote a book about it.</p>
          <p>Here, though, I’d like to give you a chance to make a few of those decisions yourself.</p>
          <p>Each of the exercises below puts you in the middle of an ordinary day at work. You’ll have colleagues to hear from, an AI assistant at your disposal, and a decision to make. Once you’ve made it, we’ll take a look at what happened.</p>
          <p>You don’t have to have read the book to participate.</p>
          <p>All I ask is that you approach the work as you ordinarily would.</p>
          <p className='friday-signature'>Ryan R. Campbell</p>
        </header>
        <ol className='earnit-exercises' id='exercises' aria-label='Interactive exercises'>
          {exercises.map((item, index) => (
            <li key={item.path}>
              <div className='earnit-chapter'>
                <span className='section-label'><span aria-hidden='true'>{String(index + 1).padStart(2, '0')} · </span>Chapter {item.chapter}</span>
                <span>{item.duration}</span>
              </div>
              <h2>{item.question}</h2>
              <p className='earnit-name'>{item.name}</p>
              <p>{item.summary}</p>
              <Link className='earnit-begin' to={{ pathname: item.path, search, hash: '#assignment' }}
                aria-label={'Begin the exercise, ' + item.name}>
                Begin the exercise <ArrowRight size={18} aria-hidden='true' />
              </Link>
            </li>
          ))}
        </ol>
      </main>
    </PageWrapper>
  )
}

export default function EarnIt() {
  const { hash, search, state } = useLocation()
  // Shared links to the original exercise used /earnit#notes, /earnit#summary, etc.
  if (hash === '#welcome' || fridayByNoon.stages.includes(hash.slice(1))) {
    return <Navigate to={{ pathname: fridayByNoon.path, search, hash }} state={state} replace />
  }
  return <Collection search={search} />
}
