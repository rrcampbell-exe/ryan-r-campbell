import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ExerciseLinks from '../EarnIt/ExerciseLinks'
import { parkOnce, fridayByNoon } from '../../constants/earnit'
import { PageWrapper } from '../../components'
import { useDocumentTitle, useMetaTags } from '../../hooks'
import { Alternatives, prompts, Reply, Takeaway } from './Alternatives'
import '../FourthCompany/FourthCompany.css'
import '../FridayByNoon/FridayByNoon.css'
import './ParkOnce.css'

const { question } = parkOnce
const title = question + ' | Make AI Earn Its Place | Ryan R. Campbell'
const description = 'A colleague could use two suggestions. Try a short workplace exercise with a scripted AI assistant.'
const metaTags = [
  { type: 'name', name: 'description', content: description },
  { type: 'property', name: 'og:title', content: title },
  { type: 'property', name: 'og:description', content: description },
  { type: 'property', name: 'og:url', content: 'https://www.ryanrcampbell.com' + parkOnce.path },
  { type: 'name', name: 'twitter:title', content: title },
  { type: 'name', name: 'twitter:description', content: description },
]
const arrow = <ArrowRight size={18} aria-hidden='true' />

function Invitation({ search }: { search: string }) {
  return (
    <article className='friday-invitation' id='welcome'>
      <p className='section-label'>An interactive exercise</p>
      <h1>{question}</h1>
      <p>Two ought to do it.</p>
      <p>I’ve got a small problem at work I’d like your help solving. You’ll have a little background information, an AI assistant at your disposal, and a colleague who’d appreciate a couple of suggestions.</p>
      <p>There’s no need to put together a presentation. A sentence or two will do.</p>
      <p>All I ask is that you approach this as you would at work.</p>
      <p className='friday-signature'>Ryan R. Campbell</p>
      <div className='friday-start'>
        <Link to={{ search, hash: '#assignment' }}>Begin the exercise {arrow}</Link>
        <span>About 3–4 minutes. No account needed.</span>
      </div>
    </article>
  )
}

function Assignment() {
  return (
    <>
      <h1>Park Once</h1>
      <p>You oversee customer service at The Fourth Company, a fictional equipment supplier. Among other things, you sell replacement parts for the machines you install.</p>
      <p>Customers can order and pay for those parts online, then stop by to pick them up.</p>
      <p>When they pull into your driveway, they have a choice to make. A left takes them to the parking lot outside the main office. A right takes them around the building to the warehouse, where Luis has their orders waiting.</p>
      <p>Quite a few of them turn left.</p>
      <figure>
        <figcaption>Dana · Monday, 9:14 a.m.</figcaption>
        <blockquote>“I just sent another customer around back. That’s seven since we opened. The last guy had his two kids out of their car seats before he came in here. I didn’t have the heart to tell him he was going to have to put them right back in.”</blockquote>
      </figure>
      <p>Dana’s been keeping track. Last week, 34 of the 86 customers who came to pick up parts stopped at the office first.</p>
      <p>Most of the orders would fit in a shoebox.</p>
      <figure>
        <figcaption>Dana · 9:16 a.m.</figcaption>
        <blockquote>“I’d like people to be able to park once, pick up their parts and get on with their day. Could you give me a couple of things we might try? I’ve got some time with Luis this afternoon.”</blockquote>
      </figure>
      <p>You have a few hundred dollars to work with and a week to try something out.</p>
    </>
  )
}

function Suggestion() {
  return (
    <figure className='park-assistant'>
      <figcaption>AI assistant · Scripted response</figcaption>
      <p>Place a yellow sandwich board at the fork in the driveway with a large right-pointing arrow and the words <strong>PARTS PICKUP</strong>.</p>
      <p>Drivers should be able to read it before they have to decide which way to turn. A portable sign would also let you experiment with its placement before investing in a permanent one.</p>
    </figure>
  )
}

function Idea({ label, text }: { label: string, text: string }) {
  return <div className='friday-excerpt park-idea'><span>{label}</span>{text}</div>
}

function Comparison({ aiFirst, first, second }: { aiFirst: boolean, first: string, second: string }) {
  const advice = <Idea label='AI’s suggestion' text='A yellow sandwich board directing customers to the warehouse.' />
  return (
    <>
      <h1>About that sign</h1>
      <figure>
        <figcaption>Luis · Monday, 1:37 p.m.</figcaption>
        <blockquote>“I can get a sandwich board from the print shop down the street. Before I call them, though, Dana tells me you had a couple of ideas of your own.”</blockquote>
      </figure>
      <p>Let’s take another look at them.</p>
      {aiFirst && advice}
      <Idea label='Your first idea' text={first} />
      {!aiFirst && advice}
      <Idea label='Your second idea' text={second} />
      <p>Now, suppose we take the sign away.</p>
      <p className='fc-question'>How many of your two ideas could we still try, just as you described them, if we couldn’t put up a sign anywhere on the property?</p>
    </>
  )
}

const outcomes = [
  {
    label: 'Neither of them',
    reply: <>You had two opportunities to decide how The Fourth Company might help its customers. Both your ideas needed a sign. For all I know, they were two very good ideas. What interests me is how we arrived at the business of putting up signs in the first place.</>,
  },
  {
    label: 'One of them',
    reply: <>You’ve given Dana at least one way to help her customers that would survive a particularly unreasonable landlord. Take another look at the idea that wouldn’t. How much of it had you already thought of when you read the assistant’s recommendation?</>,
  },
  {
    label: 'Both of them',
    reply: <>Apparently, I can save Luis a call to the print shop. Or perhaps you’d still like him to make it. The assistant’s suggestion has quite a bit going for it. It’s possible to leave the sign behind and take another part of the recommendation with you.</>,
  },
]

function Reveal({ count, aiFirst }: { count: number, aiFirst: boolean }) {
  return (
    <>
      <h1>Who said anything about a sign?</h1>
      <p>{outcomes[count].reply}</p>
      <figure>
        <figcaption>Here’s what Dana asked for.</figcaption>
        <blockquote>“I’d like people to be able to park once, pick up their parts and get on with their day.”</blockquote>
      </figure>
      <figure>
        <figcaption>Here’s what the AI assistant suggested.</figcaption>
        <blockquote>“Place a yellow sandwich board at the fork in the driveway.”</blockquote>
      </figure>
      <p>Somewhere between those two sentences, we went from helping customers pick up their orders to helping them find the warehouse.</p>
      <p>That strikes me as a perfectly reasonable way to go about it.</p>
      <p>Then I got another message from Luis.</p>
      <figure>
        <figcaption>Luis · 1:41 p.m.</figcaption>
        <blockquote>“You know, I walk past Dana’s desk every morning on my way to get coffee. If she’d clear out that cabinet behind her, I could bring most of the prepaid orders up with me.”</blockquote>
      </figure>
      <p>I mentioned earlier that most of the orders would fit in a shoebox.</p>
      <p>I wonder how much thought you gave to the size of those boxes after you saw the sign.</p>
      <h2>What did you carry forward?</h2>
      <p>There are quite a few things we could change about the assistant’s recommendation. We could change the color of the sign, what it says, how big it is or where we put it.</p>
      <p>We could paint an arrow on the pavement.</p>
      <p>We could include a photograph of the warehouse entrance in every order confirmation.</p>
      <p>By then, we’d have dispensed with the sign altogether. We’d still be working on getting customers to the warehouse.</p>
      <p>Luis, meanwhile, is working on getting the parts to the customers.</p>
      <p>One way researchers study <strong>fixation</strong> is by looking at how much of an early example survives in the alternatives people come up with.</p>
      <p>What I find particularly interesting about fixation is how much work I can put into coming up with alternatives without ever reconsidering the part of the original idea they all have in common.</p>
      {aiFirst ? (
        <>
          <p>You saw the assistant’s recommendation before I asked you for either of your ideas. Some people who try this exercise won’t see it until they’ve written down their first.</p>
          <p>I’d love to know what you would’ve come up with had I waited a little longer to show you that sandwich board.</p>
          <p>Unfortunately, I’ve made it rather difficult for either of us to find out.</p>
        </>
      ) : (
        <>
          <p>You had a chance to write down your first idea before I showed you the assistant’s recommendation. Some people who try this exercise will see the recommendation right away.</p>
          <p>You have something they don’t. You can go back and see what you were thinking before you knew what the assistant thought.</p>
          <p>Did anything from that yellow sandwich board find its way into your second idea? Was it already there in your first?</p>
        </>
      )}
    </>
  )
}

type Order = 'ai' | 'reader'
const steps = ['Your assignment', 'Your decision', 'What happened']

function Exercise({ order }: { order: Order }) {
  const { hash, search } = useLocation()
  const navigate = useNavigate()
  const aiFirst = order === 'ai'
  const [first, setFirst] = useState('')
  const [second, setSecond] = useState('')
  const [count, setCount] = useState<number | null>(null)
  const [prompt, setPrompt] = useState<number | null>(null)
  const stage = hash.slice(1)
  const link = (name: string) => ({ search, hash: '#' + name })

  function restart(other: boolean) {
    setFirst('')
    setSecond('')
    setCount(null)
    setPrompt(null)
    const params = new URLSearchParams(search)
    if (other) params.set('first', aiFirst ? 'reader' : 'ai')
    navigate({ search: params.toString(), hash: '#welcome' })
  }

  function entry(initial: boolean) {
    const value = initial ? first : second
    const update = initial ? setFirst : setSecond
    const next = initial ? (aiFirst ? 'second' : 'suggestion') : 'review'
    return (
      <>
        <label className='fc-question' htmlFor='idea'>Your {initial ? 'first' : 'second'} idea</label>
        <textarea id='idea' rows={3} autoComplete='off' aria-describedby='privacy'
          value={value} onChange={e => update(e.target.value)} />
        <p id='privacy' className='fc-caption'>A sentence or two will do. Your ideas stay on this page and clear when you refresh.</p>
        <button className='fc-primary' disabled={!value.trim()} onClick={() => navigate(link(next))}>
          {initial ? 'Keep this idea' : 'Give Dana both ideas'} {arrow}
        </button>
        <div className='fc-actions'><Link to={link('assignment')}>← Reread the assignment</Link></div>
      </>
    )
  }

  function page() {
    if (stage === 'assignment') return (
      <>
        <Assignment />
        <Link className='fc-primary' to={link('first')}>Let’s get to work {arrow}</Link>
      </>
    )
    if (stage === 'first') return (
      <>
        {aiFirst ? (
          <>
            <h1>Here’s one possibility</h1>
            <p>Dana’s already asked The Fourth Company’s AI assistant for a suggestion. She’s included its response.</p>
            <Suggestion />
            <h2>What would you suggest?</h2>
            <p>You’re welcome to use the assistant’s suggestion, make a change to it or come up with something of your own.</p>
          </>
        ) : (
          <>
            <h1>What would you suggest?</h1>
            <p>Dana’s looking for something she and Luis could try next week. What’s the first thing that comes to mind?</p>
          </>
        )}
        {entry(true)}
      </>
    )
    // Only the stage goes in the URL. A fresh visit can't reconstruct a reader's answers.
    if (!first.trim()) return null
    if (stage === 'suggestion' && !aiFirst) return (
      <>
        <h1>Here’s one possibility</h1>
        <Idea label='Your first idea' text={first} />
        <figure>
          <figcaption>Dana · 9:19 a.m.</figcaption>
          <blockquote>“Oh, I meant to send you this, too. I asked our AI assistant about it this morning.”</blockquote>
        </figure>
        <Suggestion />
        <Link className='fc-primary' to={link('second')}>Continue {arrow}</Link>
      </>
    )
    if (stage === 'second') return (
      <>
        <h1>One more thing</h1>
        <figure>
          <figcaption>Dana · 9:21 a.m.</figcaption>
          <blockquote>“Thanks. I’d like to give Luis a couple of options when I see him. What else could we do?”</blockquote>
        </figure>
        <Idea label='Your first idea' text={first} />
        {entry(false)}
      </>
    )
    if (!second.trim()) return null
    if (stage === 'review') return (
      <>
        <Comparison aiFirst={aiFirst} first={first} second={second} />
        <div className='fc-options'>
          {outcomes.map(({ label }, i) => (
            <button key={label} onClick={() => { setCount(i); navigate(link('reveal')) }}>{label} {arrow}</button>
          ))}
        </div>
      </>
    )
    if (count === null) return null
    if (stage === 'reveal') return (
      <>
        <Reveal count={count} aiFirst={aiFirst} />
        <details>
          <summary>Look back at your ideas</summary>
          <Idea label='Your first idea' text={first} />
          <Idea label='Your second idea' text={second} />
        </details>
        <h2>Give the assistant another shot</h2>
        <p>Dana’s willing to entertain a few more suggestions before she and Luis settle on something to try.</p>
        <p className='fc-question'>Which of the following would you ask the assistant?</p>
        <div className='fc-options'>
          {prompts.map(({ ask }, i) => (
            <button key={ask} onClick={() => { setPrompt(i); navigate(link('reply')) }}>{ask} {arrow}</button>
          ))}
        </div>
      </>
    )
    if (prompt === null) return null
    if (stage === 'reply') return (
      <>
        <h1>Here’s what came back</h1>
        <p className='fc-question'>{prompts[prompt].ask}</p>
        <Reply prompt={prompt} />
        <Link className='fc-primary' to={link('compare')}>See what the other two prompts produced {arrow}</Link>
        <div className='fc-actions'><Link to={link('reveal')}>← Choose another prompt</Link></div>
      </>
    )
    if (stage === 'compare') return (
      <>
        <Alternatives selected={prompt} />
        <Takeaway />
        <div className='fc-actions'>
          <button onClick={() => restart(true)}>Try the other version</button>
          <button onClick={() => restart(false)}>Start over</button>
        </div>
        <ExerciseLinks other={fridayByNoon} />
      </>
    )
    return null
  }

  const content = page()
  const step = stage === 'assignment' ? 1 : ['first', 'suggestion', 'second'].includes(stage) ? 2 : 3
  if (!content) return <Invitation search={search} />
  return (
    <article className='fc-paper' id={stage} key={stage}>
      <div className='fc-heading'><span>{steps[step - 1]}</span><span>Step {step} of 3</span></div>
      {content}
    </article>
  )
}

export default function ParkOnce() {
  useDocumentTitle(title)
  useMetaTags(metaTags)
  const { search } = useLocation()
  const [randomOrder] = useState<Order>(() => Math.random() < 0.5 ? 'ai' : 'reader')
  const requested = new URLSearchParams(search).get('first')
  const order = requested === 'ai' || requested === 'reader' ? requested : randomOrder
  return (
    <PageWrapper pageTitle='Books'>
      <main id='main-content' className='friday park-once' tabIndex={-1}>
        <Exercise key={order} order={order} />
      </main>
    </PageWrapper>
  )
}
