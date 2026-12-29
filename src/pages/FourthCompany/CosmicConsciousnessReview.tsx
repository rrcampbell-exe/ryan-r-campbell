import { useRef, useState } from 'react'
import statements from '../../content/cosmic-consciousness-review.json'

const pdf = '/downloads/cosmic-consciousness-review.pdf'

export default function CosmicConsciousnessReview() {
  const details = useRef<HTMLDetailsElement>(null)
  const [message, setMessage] = useState('')

  async function copyStatements() {
    try {
      await navigator.clipboard.writeText(statements.join('\n'))
      setMessage('Copied all ten statements, one per line.')
    } catch {
      if (details.current) details.current.open = true
      setMessage('Couldn’t copy automatically. Select the statements below and copy them manually.')
    }
  }

  return (
    <>
      <div className='fc-heading'><span>Employee survey</span><span>Ch. 16</span></div>
      <h2>The Cosmic Consciousness Review</h2>
      <p>The day shift and the night shift both saw the new schedule. Did both shifts see it while there was still time to change it?</p>
      <div className='fc-review'>
        <a href={pdf} target='_blank' rel='noopener noreferrer'>
          <img src='/downloads/cosmic-consciousness-review.png' width='487' height='630'
            alt='Preview the worksheet (PDF, opens in a new tab)' />
        </a>
        <div>
          <p>On the front, you’ll find ten statements for your next employee survey. Pick one.</p>
          <p>Before you ask your team, use the five questions on the back to predict how they’ll answer and explain why.</p>
          <a className='fc-primary' href={pdf} download>Download worksheet <span aria-hidden='true'>↓</span></a>
          <p className='fc-caption'>2 pages · Fillable PDF</p>
        </div>
      </div>
      <div className='fc-review-survey'>
        <button onClick={copyStatements}>Copy all 10 statements</button>
        <p className='fc-caption' role='status'>{message}</p>
        <details ref={details}>
          <summary>Read the survey statements</summary>
          <p>Thinking about the past six months, how much do you agree with each statement?</p>
          <p>Offer a scale from “Strongly disagree” to “Strongly agree” and a separate option for “I haven’t experienced this situation or don’t have enough information to say.”</p>
          <ol>{statements.map(statement => <li key={statement}>{statement}</li>)}</ol>
          <p className='fc-caption'>Review each statement separately. Compare groups only when you can protect confidentiality.</p>
        </details>
      </div>
    </>
  )
}
