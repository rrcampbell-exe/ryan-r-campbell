import { BookTitle } from '../../components/Books/BookTitle'
import { useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { PageWrapper } from '../../components'
import { useDocumentTitle, useMetaTags } from '../../hooks'
import memos from '../../content/interoffice-memos.json'
import worksheet from '../../content/field-notes/did-the-fix-work.json'
import CosmicConsciousnessReview from './CosmicConsciousnessReview'
import './FourthCompany.css'

const title = 'The Fourth Company | Ryan R. Campbell'
const description = 'Open three interoffice memos, live with the consequences of your replies, and bring a decision of your own to this interactive companion to The Cosmically Conscious Corporation.'
const metaTags = [
  { type: 'name', name: 'description', content: description },
  { type: 'property', name: 'og:title', content: title },
  { type: 'property', name: 'og:description', content: description },
  { type: 'property', name: 'og:url', content: 'https://www.ryanrcampbell.com/ccc' },
  { type: 'name', name: 'twitter:title', content: title },
  { type: 'name', name: 'twitter:description', content: description },
]

const number = (index: number) => String(index + 1).padStart(2, '0')
const review = { slug: 'cosmic-consciousness-review', name: 'The Cosmic Consciousness Review', prefix: '' }
const entries = [
  { slug: 'welcome', name: 'Welcome letter', prefix: '—' },
  ...memos.map((memo, index) => ({ slug: memo.slug, name: memo.title, prefix: number(index) })),
  { slug: 'your-decision', name: 'Bring your own decision', prefix: '' },
  review,
]

const exercises = [
  {
    action: 'There’s still time to change the plan.',
    heading: 'Before you decide',
    chapter: '15',
    prompts: [
      'What are you trying to protect? Whose time or money would that take?',
      'Who could tell you something that would change the plan? Can they still reach the person who decides?',
      'If you go ahead, who bears the cost? What can you change or ask someone else to change?',
    ],
    task: 'Write one sentence you’d change in the proposal.',
  },
  {
    action: 'We’ve already made the decision.',
    heading: 'Taking stock',
    chapter: '16',
    prompts: [
      'What did the decision make easier? For whom did it make things harder?',
      'Whose experience have you actually heard? What are you still guessing about?',
      'Who has the authority to make a correction? How would the people affected know it helped?',
    ],
    task: 'Write down one thing you still need to find out.',
  },
]

const Welcome = () => (
  <>
    <div className='fc-heading'><span>New employee orientation</span><span>Day one</span></div>
    <div className='fc-letter'>
      <h2>Welcome to The Fourth Company.</h2>
      <img className='fc-orientation-art' src='/art/fourth-company.webp' width='1120' height='587' alt='' />
      <p>I took the liberty of making most of the decisions for the three companies in my book.</p>
      <p>Here, you’re on your own.</p>
      <p>Well, not entirely. You’ll have colleagues, customers, suppliers, and neighbors, all of whom have lives of their own and opinions about what you ought to do with yours.</p>
      <p>Some of them have already been in touch.</p>
      <p>You’ll find their correspondence on your desk.</p>
      <p><em>Ryan R. Campbell</em></p>
      <p>P.S. I’ve put you down for Thursdays at four.</p>
    </div>
    <Link className='fc-primary' to={'#' + memos[0].slug}>Open the first memo <span aria-hidden='true'>→</span></Link>
  </>
)

const FieldNote = () => (
  <>
    <div className='fc-heading'><span>R: On Everything</span><span>Field Notes</span></div>
    <h2>{worksheet.title}</h2>
    <p>{worksheet.exercise}</p>
    <ol>
      <li>What did the people affected ask you to change?</li>
      <li>Who will check back with them?</li>
      <li>When will that happen?</li>
    </ol>
    <a className='fc-primary' href='/downloads/did-the-fix-work.pdf' download>Download worksheet <span aria-hidden='true'>↓</span></a>
    <p className='fc-caption'>{worksheet.format} · <Link to='/field-notes#did-the-fix-work'>View in Field Notes</Link></p>
  </>
)

type Stage = 'reply' | 'draft' | 'example' | 'exercise' | 'worksheet'
type Drafts = Map<string, string>

function Draft({ drafts, draftKey }: { drafts: Drafts, draftKey: string }) {
  return (
    <div className='fc-draft'>
      <label htmlFor='fc-response'>Your draft (optional)</label>
      <textarea key={draftKey} id='fc-response' rows={5} autoComplete='off' spellCheck={false}
        defaultValue={drafts.get(draftKey) ?? ''}
        onChange={event => drafts.set(draftKey, event.target.value)} />
      <p className='fc-caption'>Your draft stays on this page. Leaving the companion or reloading clears it.</p>
    </div>
  )
}

function Correspondence({ slug, drafts }: { slug: string, drafts: Drafts }) {
  const { state } = useLocation()
  const navigate = useNavigate()
  const index = memos.findIndex(memo => memo.slug === slug)
  const memo = memos[index]
  const pick = state?.pick
  const stage = state?.stage
  const choice = memo?.choices[pick]
  const exercise = exercises[pick]

  // Each memo has a shareable address. Only the step and option go in history.
  function show(stage?: Stage, option = pick) {
    navigate('#' + slug, { state: stage ? { stage, pick: option } : null })
  }

  if (slug === 'welcome') return <Welcome />
  if (slug === review.slug) return <CosmicConsciousnessReview />

  const reviewLink = !memo && exercise?.chapter === '16' && (
    <Link className='fc-primary' to={'#' + review.slug}>
      Open the Cosmic Consciousness Review <span aria-hidden='true'>→</span>
    </Link>
  )

  const next = memos[index + 1]
  const continueLink = memo && (
    <Link className='fc-primary' to={next ? '#' + next.slug : '#your-decision'}>
      {next ? 'Open the next memo' : 'Bring your own decision'} <span aria-hidden='true'>→</span>
    </Link>
  )

  if (stage === 'worksheet' && (memo?.fieldNote || exercise)) {
    return (
      <>
        <FieldNote />
        <div className='fc-actions'>
          <button onClick={() => show(memo ? 'example' : 'exercise')}>← {memo ? 'Back to the memo' : 'Your decision'}</button>
        </div>
        {continueLink}
        {reviewLink}
      </>
    )
  }

  const fieldNote = <button onClick={() => show('worksheet')}>Field Notes · {worksheet.title} →</button>

  if (slug === 'your-decision') {
    return (
      <>
        <div className='fc-heading'><span>Your workplace</span><span>Ch. {exercise?.chapter ?? '15–16'}</span></div>
        {stage === 'exercise' && exercise ? (
          <>
            <h2>{exercise.heading}</h2>
            <ol>{exercise.prompts.map(prompt => <li key={prompt}>{prompt}</li>)}</ol>
            <p>{exercise.task}</p>
            <Draft drafts={drafts} draftKey={slug + pick} />
            <div className='fc-actions'>
              <button onClick={() => show()}>← Go back</button>
              {fieldNote}
            </div>
            {reviewLink}
          </>
        ) : (
          <>
            <h2>What’s on your desk?</h2>
            <p>Bring one decision you know well. A deadline somebody moved. A request you turned down. A policy you’re about to inherit.</p>
            <p className='fc-question'>Where do things stand?</p>
            <div className='fc-options'>
              {exercises.map(({ action }, i) => (
                <button key={action} onClick={() => show('exercise', i)}>{action}<span aria-hidden='true'>→</span></button>
              ))}
            </div>
            <p className='fc-caption'>You can work through this privately. Leave names and company details out of it.</p>
          </>
        )}
      </>
    )
  }

  const heading = (
    <div className='fc-heading'>
      <span>{stage === 'reply' ? 'In reply' : stage === 'draft' ? 'Your reply' : 'Interoffice memo'}</span>
      <span>Nº {number(index)}</span>
    </div>
  )

  if (choice && stage === 'reply') {
    return (
      <>
        {heading}
        <h2>{choice.when}</h2>
        <p>You chose to {choice.action[0].toLowerCase() + choice.action.slice(1)}</p>
        <blockquote>{choice.reply}</blockquote>
        <p>— {choice.author}</p>
        <p className='fc-question'>{choice.question}</p>
        <div className='fc-actions'>
          <button onClick={() => show()}>← Try another reply</button>
          <button onClick={() => show('draft')}>Revisit the decision →</button>
        </div>
      </>
    )
  }

  if (choice && stage === 'draft') {
    return (
      <>
        {heading}
        <h2>What would you say now?</h2>
        <p>{memo.task}</p>
        <Draft drafts={drafts} draftKey={slug + pick} />
        <div className='fc-actions'>
          <button onClick={() => show('reply')}>← Reread the reply</button>
          <button onClick={() => show('example')}>See one possible response →</button>
        </div>
      </>
    )
  }

  if (choice && stage === 'example') {
    return (
      <>
        {heading}
        <h2>One possible reply</h2>
        <blockquote>{choice.example}</blockquote>
        <p>{memo.application}</p>
        <p className='fc-caption'>{memo.reference}</p>
        <div className='fc-actions'>
          <button onClick={() => show('draft')}>← Your draft</button>
          {memo.fieldNote && fieldNote}
        </div>
        {continueLink}
      </>
    )
  }

  return (
    <>
      {heading}
      <h2>{memo.subject}</h2>
      <dl><dt>From</dt><dd>{memo.sender}</dd><dt>To</dt><dd>{memo.recipient}</dd></dl>
      {memo.body.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <p className='fc-question'>{memo.request}</p>
      {memo.context && <p>{memo.context}</p>}
      <div className='fc-options'>
        {memo.choices.map(({ action }, i) => (
          <button key={action} onClick={() => show('reply', i)}>{action}<span aria-hidden='true'>→</span></button>
        ))}
      </div>
      <p className='fc-caption'>{memo.source ?? 'A fictional workplace decision.'}</p>
    </>
  )
}

export default function FourthCompany() {
  useDocumentTitle(title)
  useMetaTags(metaTags)
  const { hash } = useLocation()
  const current = entries.find(entry => '#' + entry.slug === hash) ?? entries[0]
  const drafts = useRef<Drafts>(new Map())
  const desk = useRef<HTMLHeadingElement>(null)

  function returnToDesk() {
    desk.current?.focus({ preventScroll: true })
    desk.current?.scrollIntoView({ block: 'start' })
  }

  return (
    <PageWrapper pageTitle='Books'>
      <main id='main-content' className='fourth-company' tabIndex={-1}>
        <div className='fc-intro'>
          <p className='section-label'>An interactive companion</p>
          <h1>The Fourth Company</h1>
          <p>In <Link to='/books/the-cosmically-conscious-corporation'><BookTitle>The Cosmically Conscious Corporation</BookTitle></Link>, we follow three fictional businesses through five years of decisions and their consequences.</p>
          <p className='fc-tagline'>The fourth company is yours.</p>
          <nav aria-labelledby='fc-desk'>
            <h2 className='section-label' id='fc-desk' ref={desk} tabIndex={-1}>On your desk</h2>
            {entries.map(({ slug, prefix, name }) => (
              <Link key={slug} to={'#' + slug} aria-current={current.slug === slug ? 'page' : undefined}>
                {prefix && <span aria-hidden='true'>{prefix}</span>}{name}<span aria-hidden='true'>→</span>
              </Link>
            ))}
          </nav>
        </div>
        <div className='fc-reader'>
          <article className='fc-paper' id={current.slug} aria-label={current.name}>
            <Correspondence slug={current.slug} drafts={drafts.current} />
          </article>
          <button className='fc-return' onClick={returnToDesk}>↑ Back to your desk</button>
        </div>
      </main>
    </PageWrapper>
  )
}
