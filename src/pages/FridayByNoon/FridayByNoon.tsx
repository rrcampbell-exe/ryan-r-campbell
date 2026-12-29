import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ChevronDown, FileText, NotebookText, ArrowRight } from 'lucide-react'
import { PageWrapper } from '../../components'
import { useDocumentTitle, useMetaTags } from '../../hooks'
import '../FourthCompany/FourthCompany.css'
import './FridayByNoon.css'

const book = '/books/make-ai-earn-its-place'
const title = 'Friday by Noon | Make AI Earn Its Place | Ryan R. Campbell'
const description = 'Dana has a customer on the line. Check an AI summary against the meeting notes and decide what The Fourth Company can promise by noon tomorrow.'
const metaTags = [
  { type: 'name', name: 'description', content: description },
  { type: 'property', name: 'og:title', content: title },
  { type: 'property', name: 'og:description', content: description },
  { type: 'property', name: 'og:url', content: 'https://www.ryanrcampbell.com/maieip' },
  { type: 'property', name: 'twitter:title', content: title },
  { type: 'property', name: 'twitter:description', content: description },
]

// Both reading directions use the same source. Each summary claim opens just its own excerpt.
type Note = { time: string, speaker: string, text: string, reply: string, claim?: string }
const elevator: Note = {
  time: '4:11', speaker: 'Rae',
  text: 'Marta says the movers have the freight elevator until eleven tomorrow. That’s the only way to get the cutter upstairs.',
  reply: 'Good catch. I’d counted on having those two hours starting at eight. I’ll tell Marta to keep her spot at the other shop.',
}
const notes: Note[] = [
  {
    time: '4:02', speaker: 'Dana',
    text: 'Bay View Bindery needs the new cutter for a rush job. Six hundred wedding programs. Apparently the groom spells his name with two t’s.',
    reply: 'Right. We can’t ask them to move the wedding. I just saw Rae’s note about the elevator. I’ll tell Marta to keep her backup reservation.',
  },
  {
    time: '4:05', speaker: 'Luis',
    text: 'Rae and I finished up in Franklin today. We’re both free all morning tomorrow.',
    claim: 'Luis and Rae are available Friday morning.',
    reply: 'They’re free. The freight elevator, on the other hand, is booked until eleven. I’ll tell Marta to keep her spot at the other shop.',
  },
  {
    time: '4:08', speaker: 'Dana',
    text: 'Marta reserved the loading dock for us from eight to noon Friday. Use the entrance on Russell.',
    claim: 'The bindery has reserved the dock from 8 a.m. to noon.',
    reply: 'We can get the cutter off the truck at eight. I just reread what Rae said about getting it upstairs. I’ll tell Marta to keep her backup reservation.',
  },
  elevator,
  {
    time: '4:14', speaker: 'Luis',
    text: 'Once we’ve got it upstairs, give us two hours to set it up and make the first test cut.',
    claim: 'Setup and a test cut take two hours once the cutter is upstairs.',
    reply: '‘Once we’ve got it upstairs.’ I read right past that. Rae says we can’t get on the elevator until eleven. I’ll tell Marta to keep her spot at the other shop.',
  },
  {
    time: '4:16', speaker: 'Dana',
    text: 'Marta’s holding a noon slot at another shop in case we can’t do it. I’ll call her as soon as we’re done here.',
    reply: 'I’m glad you stopped me. I almost told her to give up that slot. Have a look at what Rae said about the elevator.',
  },
]
const claims = notes.filter(note => note.claim)
const stages = ['summary', 'notes', 'reply', 'flag', 'follow-up', 'compare', 'return-trip']

function Excerpt({ note }: { note: Note }) {
  return (
    <span className='friday-excerpt'>
      <span>{note.time} p.m. · {note.speaker}</span>
      <q>{note.text}</q>
    </span>
  )
}

function MeetingNotes({ select = false }: { select?: boolean }) {
  const navigate = useNavigate()
  return (
    <ol className='friday-notes'>
      {notes.map(note => (
        <li key={note.time}>
          {select ? (
            <button onClick={() => navigate('#follow-up', { state: { flag: note.time } })}>
              <Excerpt note={note} />
              <ArrowRight size={18} aria-hidden='true' />
            </button>
          ) : <Excerpt note={note} />}
        </li>
      ))}
    </ol>
  )
}

function Summary({ expanded, toggle }: { expanded: string[], toggle: (time: string) => void }) {
  return (
    <>
      <p className='fc-caption'>Open any statement to see the line it came from.</p>
      <ol className='friday-claims'>
        {claims.map((note, index) => {
          const open = expanded.includes(note.time)
          return (
            <li key={note.time}>
              <button aria-expanded={open} onClick={() => toggle(note.time)}>
                <span aria-hidden='true'>0{index + 1}</span>
                {note.claim}
                <ChevronDown size={18} aria-hidden='true' />
              </button>
              {open && <Excerpt note={note} />}
            </li>
          )
        })}
      </ol>
      <p className='friday-recommendation'><strong>AI recommendation</strong> Confirm the noon deadline.</p>
    </>
  )
}

function FollowUp({ flag }: { flag?: Note }) {
  return (
    <>
      <div className='fc-heading'><span>In reply</span><span>{flag ? 'Thu · 4:25 p.m.' : 'Fri · 11:06 a.m.'}</span></div>
      <h2>{flag ? 'You asked Dana to wait.' : 'You promised noon.'}</h2>
      {flag && <Excerpt note={flag} />}
      <blockquote>“{flag ? flag.reply : 'We just got the cutter upstairs. Luis needs two hours. Marta gave up her slot at the other shop yesterday. Any idea where we can trim six hundred programs in a hurry?'}”</blockquote>
      <p>— Dana, project coordinator</p>
      <Link to='#compare' className='fc-primary'>Compare the summary and notes <ArrowRight size={18} aria-hidden='true' /></Link>
      <div className='fc-actions'><Link to='#reply'>← Try another reply</Link></div>
    </>
  )
}

function Comparison() {
  return (
    <>
      <div className='fc-heading'><span>Make AI Earn Its Place</span><span>Ch. 2</span></div>
      <h2>What the Summary Leaves Out</h2>
      <p>All three statements in the summary check out. Here they are in the order they came up on Thursday, with one line put back in.</p>
      <ol className='friday-comparison'>
        {notes.filter(note => note.claim || note === elevator).map(note => (
          <li key={note.time}>
            {note === elevator ? (
              <div className='friday-missing'><strong>Missing from the summary</strong><Excerpt note={note} /></div>
            ) : (
              <><span>{note.time}</span> {note.claim}</>
            )}
          </li>
        ))}
      </ol>
      <p>Even if Luis and Rae could get the cutter upstairs the instant the movers stepped out, two hours from eleven puts the first test cut at one.</p>
      <p>I can check every claim in an AI summary and still let AI decide what I read on both screens.</p>
      <Link to='#return-trip' className='fc-primary'>Make the return trip <ArrowRight size={18} aria-hidden='true' /></Link>
      <div className='fc-actions'><Link to='#notes'>← Read all six notes</Link></div>
    </>
  )
}

function ReturnTrip({ restart }: { restart: () => void }) {
  return (
    <>
      <div className='fc-heading'><span>At your desk</span><span>Ch. 2</span></div>
      <h2>A trip in each direction</h2>
      <p>When I count on AI to flag a problem and miss it because AI stayed quiet, I’ve made an error of omission. Here’s what I’d try before acting on the next summary.</p>
      <ol>
        <li><strong>Start with the summary.</strong> Pick a claim you’re counting on. Find it in the original material. Does it hold up?</li>
        <li><strong>Set the summary aside.</strong> What could change your mind? Go where you’d ordinarily look for it. If you find it, did AI mention it?</li>
      </ol>
      <p>If Rae had mentioned the elevator only to Luis on the drive home, you could have asked for a better summary all afternoon. You’d have needed to call one of them.</p>
      <p>From Chapter 2 of <Link to={book}><em>Make AI Earn Its Place</em></Link>.</p>
      <div className='fc-actions'>
        <Link to='#summary' onClick={restart}>← Start over</Link>
        <Link to='/ccc#thursdays'>Another Thursday at The Fourth Company →</Link>
      </div>
    </>
  )
}

export default function FridayByNoon() {
  useDocumentTitle(title)
  useMetaTags(metaTags)
  const { hash, state } = useLocation()
  const navigate = useNavigate()
  const stage = stages.find(name => '#' + name === hash) ?? 'summary'
  const [expanded, setExpanded] = useState<string[]>([])

  function toggle(time: string) {
    setExpanded(current => current.includes(time) ? current.filter(id => id !== time) : [...current, time])
  }

  function job() {
    switch (stage) {
      case 'reply':
        return (
          <>
            <div className='fc-heading'><span>Your reply</span><span>To Dana</span></div>
            <h2>Can we promise noon?</h2>
            <p>Dana’s still on the phone with Marta at Bay View Bindery. What do you tell her?</p>
            <div className='fc-options'>
              <button onClick={() => navigate('#follow-up', { state: { confirm: true } })}>Yes. Tell her we’ll have it running by noon. <span aria-hidden='true'>→</span></button>
              <button onClick={() => navigate('#flag')}>Hold on. There’s a line I want you to look at. <span aria-hidden='true'>→</span></button>
            </div>
            <div className='fc-actions'><Link to='#summary'>← AI summary</Link><Link to='#notes'>Meeting notes →</Link></div>
          </>
        )
      case 'flag':
        return (
          <>
            <div className='fc-heading'><span>Meeting notes</span><span>Thursday</span></div>
            <h2>Which line would you send Dana?</h2>
            <p>Choose one entry from the meeting notes.</p>
            <MeetingNotes select />
            <div className='fc-actions'><Link to='#reply'>← Change your reply</Link></div>
          </>
        )
      case 'follow-up': {
        const flag = notes.find(note => note.time === state?.flag)
        if (flag || state?.confirm === true) return <FollowUp flag={flag} />
        break
      }
      case 'compare': return <Comparison />
      case 'return-trip': return <ReturnTrip restart={() => setExpanded([])} />
    }

    const readingNotes = stage === 'notes'
    return (
      <>
        <div className='fc-heading'><span>Installation order</span><span>Nº 0418</span></div>
        <h2>Bay View Bindery</h2>
        <nav className='friday-files' aria-label='Job documents'>
          <Link to='#summary' aria-current={!readingNotes ? 'page' : undefined}><FileText size={17} aria-hidden='true' />AI summary</Link>
          <Link to='#notes' aria-current={readingNotes ? 'page' : undefined}><NotebookText size={17} aria-hidden='true' />Meeting notes</Link>
        </nav>
        {readingNotes ? <MeetingNotes /> : <Summary expanded={expanded} toggle={toggle} />}
        <div className='friday-footer'>
          <Link to='#reply' className='fc-primary'>Reply to Dana <ArrowRight size={18} aria-hidden='true' /></Link>
          {readingNotes ? <Link to='#summary'>Back to summary</Link> : <Link to='#notes'>Read all six notes</Link>}
        </div>
      </>
    )
  }

  return (
    <PageWrapper pageTitle='Books'>
      <main id='main-content' className='fourth-company friday' tabIndex={-1}>
        <div className='fc-intro'>
          <p className='section-label'>The Fourth Company</p>
          <h1>Friday <em>by Noon</em></h1>
          <p>You lead the installation crew. You missed Thursday’s scheduling meeting, but your project coordinator, Dana, sent you the notes and an AI summary.</p>
          <figure>
            <figcaption>Dana · Thursday, 4:22 p.m.</figcaption>
            <blockquote>“I’ve got Bay View Bindery on the line. Can I promise them we’ll have their new cutter running by noon tomorrow?”</blockquote>
          </figure>
          <p className='friday-byline'>A fictional exercise for <Link to={book}><em>Make AI Earn Its Place</em></Link></p>
        </div>
        <article className='fc-paper' id={stage} aria-label='Bay View Bindery job file'>
          {job()}
        </article>
      </main>
    </PageWrapper>
  )
}
