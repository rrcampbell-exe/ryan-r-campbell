import { BookTitle } from '../../components/Books/BookTitle'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Copy } from 'lucide-react'

export const prompts = [
  {
    ask: 'Give me three alternatives to the sandwich board that would be easier for drivers to see.',
    answers: [
      'Mount a reflective directional sign high enough to be visible over parked vehicles.',
      'Paint a large right-pointing arrow and the words PARTS PICKUP on the driveway.',
      'Install a vertical feather flag at the entrance to the warehouse drive.',
    ],
  },
  {
    ask: 'Give me three ways to help customers find the warehouse without stopping at the office.',
    answers: [
      'Include a photograph of the warehouse entrance in the pickup confirmation.',
      'Send customers a map link that takes them directly to the warehouse door.',
      'Add a short set of directions to the text customers receive when their orders are ready.',
    ],
  },
  {
    ask: 'Give me three ways customers could pick up their orders without having to park twice.',
    answers: [
      'Move smaller prepaid orders to a secure pickup cabinet at the main office.',
      'Let customers park in either lot and text their order number to request curbside pickup.',
      'Send customers directions to the appropriate entrance based on the size and location of their order.',
    ],
  },
]

export function Reply({ prompt }: { prompt: number }) {
  return (
    <figure className='park-assistant'>
      <figcaption>AI assistant · Scripted response</figcaption>
      <ol>{prompts[prompt].answers.map(answer => <li key={answer}>{answer}</li>)}</ol>
    </figure>
  )
}

export function Alternatives({ selected }: { selected: number }) {
  return (
    <>
      <h1>A word about alternatives</h1>
      <p>I asked the assistant for alternatives three times.</p>
      {prompts.map(({ ask }, i) => (
        <details key={ask} open={i !== selected}>
          <summary>{i === selected && <strong>Your prompt · </strong>}{ask}</summary>
          <Reply prompt={i} />
        </details>
      ))}
      <p>The first time, I got three ways to direct traffic. The second time, I got three ways to give customers directions before they arrived.</p>
      <p>By the third, I had Luis walking around with an armful of boxes.</p>
      <p>The assistant was quite obliging on all three occasions. I was the one who kept telling it which possibilities to entertain.</p>
      <p>Incidentally, I might still go with the sandwich board.</p>
      <p>I’d want to know how much of Luis’s morning we’d be committing to moving boxes, how much room Dana has in that cabinet and what happens when somebody comes in to pick up a part that weighs eighty pounds.</p>
      <p>A $150 sign might well be the best idea we had all day.</p>
      <p>I’d feel considerably better about buying it having given the others some thought.</p>
    </>
  )
}

const reusable = 'Here’s what I’m trying to accomplish: [describe the outcome].\n\nSuggest three meaningfully different ways to accomplish it. Tell me what each approach assumes, what it would cost us in time or effort and what we could check before committing to it.'

export function Takeaway() {
  const [status, setStatus] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(reusable)
      setStatus('Prompt copied.')
    } catch {
      setStatus('Select the prompt above and copy it manually.')
    }
  }

  return (
    <>
      <h2>Try this the next time you ask AI for ideas</h2>
      <p>Before you ask AI to improve something, write down what you’re trying to accomplish. See if you can get through the sentence without mentioning the thing you’re about to ask it to improve.</p>
      <p><s>How can we make our parts pickup sign easier to see?</s></p>
      <p><strong>How can customers pick up their orders without having to park twice?</strong></p>
      <p>If you already have a hunch about what’s going on, give yourself a minute to finish these three sentences.</p>
      <div className='friday-excerpt'>
        <p><strong>I suspect</strong> customers are turning left because they don’t know where to pick up their orders.</p>
        <p><strong>I suspect this because</strong> 34 customers came into the office last week looking for parts we’d set aside in the warehouse.</p>
        <p><strong>I’d reconsider this if</strong> customers told me they knew where to go but had a reason to stop at the office anyway.</p>
      </div>
      <p>That last sentence gives Dana something useful to do the next time somebody walks through the door.</p>
      <p>She can ask.</p>
      <p>And if we do put up the sign, I’d be interested in knowing how many of the next 86 customers end up parking twice.</p>
      <h2>A prompt worth keeping</h2>
      <p className='park-prompt'>{reusable}</p>
      <button className='fc-primary' onClick={copy}>Copy prompt <Copy size={17} aria-hidden='true' /></button>
      <span role='status'>{status}</span>
      <div className='friday-book'>
        <p>This exercise draws on Chapter 1, “The First Answer,” of <BookTitle>Make AI Earn Its Place</BookTitle>. In the book, I explore how easily the answers we get from AI can influence the questions we think to ask next.</p>
        <Link className='fc-primary' to='/books/make-ai-earn-its-place'>Explore the book <ArrowRight size={18} aria-hidden='true' /></Link>
      </div>
    </>
  )
}
