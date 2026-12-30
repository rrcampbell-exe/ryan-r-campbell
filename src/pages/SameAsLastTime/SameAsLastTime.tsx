import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageWrapper } from '../../components'
import { BookTitle } from '../../components/Books/BookTitle'
import { sameAsLastTime } from '../../constants/earnit'
import { useDocumentTitle, useMetaTags } from '../../hooks'
import ExerciseLinks from '../EarnIt/ExerciseLinks'
import '../FourthCompany/FourthCompany.css'
import '../FridayByNoon/FridayByNoon.css'
import './SameAsLastTime.css'

const { question, summary, path, duration } = sameAsLastTime
const title = question + ' | Make AI Earn Its Place | Ryan R. Campbell'
const metaTags = [
  { type: 'name', name: 'description', content: summary },
  { type: 'property', name: 'og:title', content: title },
  { type: 'property', name: 'og:description', content: summary },
  { type: 'property', name: 'og:url', content: 'https://www.ryanrcampbell.com' + path },
  { type: 'name', name: 'twitter:title', content: title },
  { type: 'name', name: 'twitter:description', content: summary },
]
const arrow = <ArrowRight size={18} aria-hidden='true' />
const steps = ['Your assignment', 'Your decision', 'What happened']

function FirstCustomer() {
  return (
    <>
      <h1>{sameAsLastTime.name}</h1>
      <p>You work for The Fourth Company. Two of your customers have borrowed paper cutters from you while they wait for their new machines.</p>
      <p>The first customer’s new cutter is due at 1 p.m. tomorrow. Here’s what they had to say about the loaner.</p>
      <figure>
        <figcaption>First customer</figcaption>
        <blockquote>“We’re all done with the loaner. Would you mind picking it up when you deliver the new one? That way I only have to open the loading dock once.”</blockquote>
      </figure>
      <p>You ask your AI assistant when to schedule the pickup.</p>
      <figure className='pickup-advice'>
        <figcaption>AI assistant · Scripted response</figcaption>
        <p>Schedule the pickup for 1 p.m. The customer has finished using the loaner, so the crew can exchange the two machines in one visit.</p>
      </figure>
    </>
  )
}

function Reveal({ instruction }: { instruction: string }) {
  return (
    <>
      <h1>That afternoon</h1>
      <div className='friday-excerpt pickup-instruction'><span>Your instruction to the crew</span>{instruction}</div>
      <dl className='pickup-log'>
        <dt>1:00 p.m.</dt><dd>The new cutter arrives.</dd>
        <dt>2:45 p.m.</dt><dd>The crew finishes installing it.</dd>
        <dt>2:52 p.m.</dt><dd>The first test cut comes out crooked.</dd>
        <dt>3:17 p.m.</dt><dd>The customer approves the first good cut.</dd>
      </dl>
      <p>Had the crew driven off with the loaner at 1:05, they’d have taken the only working cutter in the building with them.</p>
      <p>Even if they’d waited until the new one was installed, they’d have been 32 minutes early.</p>
      <p>Here’s what I’d have wanted on the work order.</p>
      <blockquote>Collect the loaner once the customer confirms the new cutter is working.</blockquote>
      <h2>What could you use again?</h2>
      <p>What interests me about the assistant’s first recommendation is how much of it we could have used again.</p>
      <p>The time it suggested? Probably not.</p>
      <p>The reason it gave us for suggesting it? Absolutely.</p>
      <p>In both cases, we could pick up the loaner as soon as the customer was through with it. For the second customer, that took until 3:17.</p>
      <p>Recognizing what we can carry forward from an earlier experience and applying it to a new one is an example of <strong>transfer of learning</strong>.</p>
      <p>The next time AI helps you solve a problem, hang on to its explanation. When a similar problem comes along, have a go at it yourself before consulting that explanation. See if you can identify what you can use again and what you’d be sorry to repeat.</p>
      <p>Then, by all means, get a second opinion.</p>
      <div className='friday-book'>
        <p>This exercise draws on Chapter 3, “The Work We Stop Practicing,” of <BookTitle>Make AI Earn Its Place</BookTitle>.</p>
        <Link className='fc-primary' to='/books/make-ai-earn-its-place'>Explore the book {arrow}</Link>
      </div>
    </>
  )
}

export default function SameAsLastTime() {
  useDocumentTitle(title)
  useMetaTags(metaTags)
  const { hash, search } = useLocation()
  const navigate = useNavigate()
  const [instruction, setInstruction] = useState('')
  const link = (hash: string) => ({ search, hash })

  function exercise() {
    switch (hash) {
      case '#assignment':
        return (
          <>
            <FirstCustomer />
            <Link className='fc-primary' to={link('#decision')}>Take the next one {arrow}</Link>
          </>
        )
      case '#decision':
        return (
          <>
            <h1>One more pickup</h1>
            <p>Another customer has a loaner to return. Their new paper cutter is due to arrive at 1 p.m. tomorrow, too.</p>
            <figure>
              <figcaption>Second customer</figcaption>
              <blockquote>“We’ve got a few thousand wedding programs to finish up tomorrow. We’re planning to keep cutting them on the loaner right up until we can switch over to the new machine.”</blockquote>
            </figure>
            <label className='fc-question' htmlFor='instruction'>When should the crew pick up the loaner?</label>
            <textarea id='instruction' rows={3} autoComplete='off' aria-describedby='hint'
              value={instruction} onChange={event => setInstruction(event.target.value)} />
            <p className='fc-caption' id='hint'>Write one sentence for the crew. It stays on this page and clears when you refresh.</p>
            <button className='fc-primary' disabled={!instruction.trim()} onClick={() => navigate(link('#reveal'))}>
              See what happened {arrow}
            </button>
            <div className='fc-actions'><Link to={link('#assignment')}>← Reread the first request</Link></div>
          </>
        )
      case '#reveal':
        // A shared URL or refresh has no instruction to compare with the crew’s log.
        if (!instruction.trim()) return null
        return (
          <>
            <Reveal instruction={instruction.trim()} />
            <div className='fc-actions'>
              <Link to={link('#welcome')} onClick={() => setInstruction('')}>Start over</Link>
            </div>
            <ExerciseLinks />
          </>
        )
      default:
        return null
    }
  }

  const page = exercise()
  const step = hash === '#assignment' ? 1 : hash === '#decision' ? 2 : 3
  return (
    <PageWrapper pageTitle='Books'>
      <main id='main-content' className='friday same-as-last-time' tabIndex={-1}>
        {page ? (
          <article className='fc-paper' id={hash.slice(1)} key={hash}>
            <div className='fc-heading'><span>{steps[step - 1]}</span><span>Step {step} of 3</span></div>
            {page}
          </article>
        ) : (
          <article className='friday-invitation' id='welcome'>
            <p className='section-label'>An interactive exercise</p>
            <h1>{question}</h1>
            <p>I’ve got two customers who need us to pick up a piece of equipment.</p>
            <p>I’ll show you what our AI assistant suggested we do for the first one. I’d like you to take care of the second.</p>
            <p>A sentence will do.</p>
            <p className='friday-signature'>Ryan R. Campbell</p>
            <div className='friday-start'>
              <Link to={link('#assignment')}>Begin the exercise {arrow}</Link>
              <span>About {duration}. No account needed.</span>
            </div>
          </article>
        )}
      </main>
    </PageWrapper>
  )
}
