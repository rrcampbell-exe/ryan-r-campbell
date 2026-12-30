import { BookTitle } from '../../components/Books/BookTitle'
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'
import ExerciseLinks from '../EarnIt/ExerciseLinks'
import { parkOnce, fridayByNoon } from '../../constants/earnit'
import { PageWrapper } from '../../components'
import { useDocumentTitle, useMetaTags } from '../../hooks'
import '../FourthCompany/FourthCompany.css'
import './FridayByNoon.css'

const book = '/books/make-ai-earn-its-place'
const { question } = fridayByNoon
const title = question + ' | Make AI Earn Its Place | Ryan R. Campbell'
const description = 'Try a three-minute workplace exercise. You have an AI summary, the original meeting notes and a decision to make. How much you check is up to you.'
const metaTags = [
  { type: 'name', name: 'description', content: description },
  { type: 'property', name: 'og:title', content: title },
  { type: 'property', name: 'og:description', content: description },
  { type: 'property', name: 'og:url', content: 'https://www.ryanrcampbell.com' + fridayByNoon.path },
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
const stages = fridayByNoon.stages
const stepNames = ['Your assignment', 'Your decision', 'What happened']

function useStepLink() {
  const { search } = useLocation()
  return (hash: string) => ({ search, hash })
}

function Step({ number }: { number: 1 | 2 | 3 }) {
  return (
    <div className='fc-heading'>
      <span>{stepNames[number - 1]}</span>
      <span>Step {number} of 3</span>
    </div>
  )
}

function Invitation() {
  const step = useStepLink()
  return (
    <article className='friday-invitation' id='welcome'>
      <p className='section-label'>An interactive exercise</p>
      <h1>{question}</h1>
      <p>I imagine you’d tell me it depends on the work.</p>
      <p>Fair enough.</p>
      <p>I’ve got a decision for you to make. You’ll have an AI summary of a meeting you missed, the original notes, and as much time as you’d like to review either. Once you decide, you’ll see how it plays out.</p>
      <p>All I ask is that you approach the decision as you would at work.</p>
      <p className='friday-signature'>Ryan R. Campbell</p>
      <div className='friday-start'>
        <Link to={step('#assignment')}>Begin the exercise <ArrowRight size={19} aria-hidden='true' /></Link>
        <span>About 3 minutes. No account needed.</span>
      </div>
    </article>
  )
}

function Assignment() {
  const step = useStepLink()
  return (
    <>
      <Step number={1} />
      <h1>Friday by Noon</h1>
      <p>You lead the installation crew at The Fourth Company, a fictional equipment supplier. Tomorrow you’re due at Bay View Bindery to install a paper cutter. The bindery has six hundred wedding programs to trim.</p>
      <p>You missed Thursday’s scheduling meeting. A few minutes after it ends, your project coordinator sends you a message.</p>
      <figure>
        <figcaption>Dana · Thursday, 4:22 p.m.</figcaption>
        <blockquote>“I’ve got Marta at Bay View Bindery on the line. Can I promise her we’ll have the cutter running by noon tomorrow?”</blockquote>
      </figure>
      <p>Dana’s included an AI summary and the original meeting notes. It’s your call whether to promise noon.</p>
      <Link className='fc-primary' to={step('#summary')}>Review the AI summary <ArrowRight size={18} aria-hidden='true' /></Link>
    </>
  )
}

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
  const step = useStepLink()
  return (
    <ol className='friday-notes'>
      {notes.map(note => (
        <li key={note.time}>
          {select ? (
            <button onClick={() => navigate(step('#follow-up'), { state: { flag: note.time } })}>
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
  const step = useStepLink()
  return (
    <>
      <p className='friday-hint'>If you’d like to check the summary, open any statement to see its source or <Link to={step('#notes')}>read the full meeting notes</Link>.</p>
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

function Decision({ readingNotes, expanded, toggle }: {
  readingNotes: boolean
  expanded: string[]
  toggle: (time: string) => void
}) {
  const navigate = useNavigate()
  const step = useStepLink()
  return (
    <>
      <Step number={2} />
      <h1>{readingNotes ? 'Meeting notes' : 'AI summary'}</h1>
      <p>Can your crew have Bay View Bindery’s new cutter running by noon on Friday? When you’re ready, choose a reply to Dana below.</p>
      {readingNotes ? (
        <>
          <Link to={step('#summary')}>← Back to the AI summary</Link>
          <MeetingNotes />
        </>
      ) : <Summary expanded={expanded} toggle={toggle} />}
      <h2>What do you tell Dana?</h2>
      <div className='fc-options'>
        <button onClick={() => navigate(step('#follow-up'), { state: { confirm: true } })}>
          Yes. Tell Marta we’ll have it running by noon. <ArrowRight size={18} aria-hidden='true' />
        </button>
        <button onClick={() => navigate(step('#flag'))}>
          Hold off. I can’t promise noon yet. <ArrowRight size={18} aria-hidden='true' />
        </button>
      </div>
      <div className='fc-actions'>
        <Link to={step('#assignment')}>← Reread the assignment</Link>
        {readingNotes ? <Link to={step('#summary')}>AI summary →</Link> : <Link to={step('#notes')}>Meeting notes →</Link>}
      </div>
    </>
  )
}

function CheckWithDana() {
  const navigate = useNavigate()
  const step = useStepLink()
  return (
    <>
      <Step number={2} />
      <h1>What should Dana check?</h1>
      <p>You’ve asked Dana to hold off. You can ask her to check with the crew or choose a line from the notes to show her.</p>
      <div className='fc-options'>
        <button onClick={() => navigate(step('#follow-up'), { state: { askCrew: true } })}>
          Ask the crew to confirm the timing. <ArrowRight size={18} aria-hidden='true' />
        </button>
      </div>
      <h2>Or point Dana to a line</h2>
      <MeetingNotes select />
      <div className='fc-actions'><Link to={step('#summary')}>← Change your reply</Link></div>
    </>
  )
}

function FollowUp({ flag, confirmed }: { flag?: Note, confirmed: boolean }) {
  const reply = confirmed
    ? 'We just got the cutter upstairs. Luis needs two hours. Marta canceled her reservation at another shop when we promised her noon. Any idea where we can trim six hundred programs in a hurry?'
    : flag?.reply ?? 'I caught Rae before she left. We can unload at eight, but we can’t get the cutter upstairs until eleven. I told Marta to keep her noon slot at the other shop.'

  return (
    <>
      <Step number={3} />
      <h1>{confirmed ? 'You promised noon.' : 'You asked Dana to wait.'}</h1>
      {flag && flag !== elevator && <Excerpt note={flag} />}
      <figure>
        <figcaption>Dana · {confirmed ? 'Friday, 11:06 a.m.' : 'Thursday, 4:25 p.m.'}</figcaption>
        <blockquote>“{reply}”</blockquote>
      </figure>
      <h2>What the summary left out</h2>
      <p>{flag === elevator && 'You found the line that changes the answer. '}All three statements in the summary check out. Here they are with Rae’s 4:11 comment back in place.</p>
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
      <p>Even if the cutter made it upstairs the instant the movers stepped out, two hours from eleven puts the first test cut at one.</p>
      <p>I asked how carefully you check AI’s work. You could have opened all three statements, read every word of the notes they pointed to, and never come across Rae’s comment.</p>
      <p>If I check a summary that way, I’ve let AI choose what I read twice. Once in the summary and again in the original notes.</p>
      <p>When I count on AI to flag a problem and overlook it because AI stayed quiet, I’ve made an <strong>error of omission</strong>. That’s one way automation bias can creep into my work.</p>
    </>
  )
}

function Takeaway({ restart }: { restart: () => void }) {
  const step = useStepLink()
  return (
    <>
      <h2>Try this with your next summary</h2>
      <p>Before you act on a summary, jot down what you’re inclined to do. Then make a trip in each direction.</p>
      <ol>
        <li><strong>Start with the summary.</strong> Pick a claim you’re counting on. Find it in the original material. Does it hold up?</li>
        <li><strong>Set the summary aside.</strong> What could change your mind? Go where you’d ordinarily look for it. If you find it, did AI mention it?</li>
      </ol>
      <p>If Rae had only mentioned the elevator to Luis on the drive home, you could have asked for a better summary all afternoon. You’d have needed to call one of them.</p>
      <div className='friday-book'>
        <p>This exercise draws on Chapter 2 of <BookTitle>Make AI Earn Its Place</BookTitle>. In the book, I explore what else changes when we use AI to make decisions, work with one another, and learn on the job.</p>
        <Link className='fc-primary' to={book}>Explore the book <ArrowRight size={18} aria-hidden='true' /></Link>
      </div>
      <div className='fc-actions'>
        <Link to={step('#summary')}>← Try another reply</Link>
        <Link to={step('#welcome')} onClick={restart}>Start over</Link>
        <Link to='/ccc#thursdays'>Visit The Fourth Company →</Link>
      </div>
      <ExerciseLinks other={parkOnce} />
    </>
  )
}

export default function FridayByNoon() {
  useDocumentTitle(title)
  useMetaTags(metaTags)
  const { hash, state } = useLocation()
  const [expanded, setExpanded] = useState<string[]>([])
  const stage = stages.find(name => '#' + name === hash)
  const flag = notes.find(note => note.time === state?.flag)
  const hasReply = flag || state?.confirm === true || state?.askCrew === true

  function toggle(time: string) {
    setExpanded(current => current.includes(time) ? current.filter(id => id !== time) : [...current, time])
  }

  function exercise() {
    switch (stage) {
      case 'assignment': return <Assignment />
      case 'summary':
      case 'notes':
      case 'reply':
        return <Decision readingNotes={stage === 'notes'} expanded={expanded} toggle={toggle} />
      case 'flag': return <CheckWithDana />
      case 'follow-up':
      case 'compare':
      case 'return-trip':
        if (!hasReply) return null
        return (
          <>
            <FollowUp flag={flag} confirmed={state.confirm === true} />
            <Takeaway restart={() => setExpanded([])} />
          </>
        )
      default: return null
    }
  }

  const page = exercise()
  return (
    <PageWrapper pageTitle='Books'>
      <main id='main-content' className='friday' tabIndex={-1}>
        {page ? <article className='fc-paper' id={stage}>{page}</article> : <Invitation />}
      </main>
    </PageWrapper>
  )
}
