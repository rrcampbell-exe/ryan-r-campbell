import { PageWrapper } from '../../components'
import { PROFESSIONAL_TITLE, PUBLICATION } from '../../constants/site'
import { useDocumentTitle, useMetaTags } from '../../hooks'
import './FieldNotes.css'

const title = 'Field Notes | Ryan R. Campbell'
const description = 'Free, fillable worksheets to go with the essays and podcast episodes of R: On Everything.'
const notes = [
  {
    slug: 'attention-inventory',
    title: 'A personal attention inventory',
    topic: 'Attention',
    summary: 'You step away while an AI assistant works. When you come back, can you explain the change you’re about to approve?',
    exercise: 'Try this with one interruption. Decide which choice you want to stay for, or write down the first thing you’ll check when you return.',
    format: '1 page · Fillable PDF',
    mobileFormat: '6 pages · Mobile PDF',
    sourceTitle: 'Who Owns Your Attention? How Technology Competes for Your Mind',
    sourceUrl: 'https://pnc.st/s/r-on-everything/a8df2bc8/who-owns-your-attention-',
    release: '2027-01-07T02:10:00-06:00',
    relatedTitle: 'When Humans Enter the Process Later',
    relatedUrl: PUBLICATION + 'p/when-humans-enter-the-process-later',
  },
  {
    slug: 'did-the-fix-work',
    title: 'Did the fix work?',
    topic: 'Community impact',
    summary: 'A resident said mud from construction trucks made it hard to see the lane markings at night. The developer reported adding a second street sweeper. Could she see the lines afterward?',
    exercise: 'Pick one decision you made. Write down what the people affected asked you to change, who will check back with them, and when.',
    format: '1 page · Fillable PDF',
    sourceTitle: 'How Do You Unsubscribe From Truck Traffic?',
    sourceUrl: PUBLICATION + 'p/openai-saline-data-center',
    relatedTitle: 'Before You Call Someone Resistant to Change',
    relatedUrl: PUBLICATION + 'p/the-abcs-of-leading-people-through',
  },
]

const FieldNotes = () => {
  useDocumentTitle(title)
  useMetaTags([
    { type: 'name', name: 'description', content: description },
    { type: 'property', name: 'og:title', content: title },
    { type: 'property', name: 'og:description', content: description },
    { type: 'property', name: 'twitter:title', content: title },
    { type: 'property', name: 'twitter:description', content: description },
  ])

  return (
    <PageWrapper pageTitle={PROFESSIONAL_TITLE}>
      <main id='main-content' tabIndex={-1} className='field-notes'>
        <p className='section-label'>R: On Everything</p>
        <h1>Field Notes</h1>
        <p>{description}</p>
        {notes.map(note => (
          <article key={note.slug} id={note.slug}>
            <div>
              <p className='section-label'>{note.topic}</p>
              <h2>{note.title}</h2>
              <p>{note.summary}</p>
              <p>{note.exercise}</p>
              <div className='field-notes__download'>
                <a className='btn-primary' href={`/downloads/${note.slug}.pdf`} download aria-label={`Download worksheet — ${note.title}`}>
                  Download worksheet
                </a>
                <span>{note.format}</span>
              </div>
              {note.mobileFormat && (
                <div className='field-notes__download'>
                  <a className='btn-secondary' href={`/downloads/${note.slug}-mobile.pdf`} download aria-label={`Download mobile edition — ${note.title}`}>
                    Download mobile edition
                  </a>
                  <span>{note.mobileFormat}</span>
                </div>
              )}
              <p className='field-notes__source'>
                {note.release && Date.now() < Date.parse(note.release)
                  ? <>Podcast · <time dateTime={note.release}>January 7, 2027</time> · <em>{note.sourceTitle}</em></>
                  : <>From <a href={note.sourceUrl}>{note.sourceTitle}</a></>}
              </p>
              <p className='field-notes__source'>Related essay · <a href={note.relatedUrl}>{note.relatedTitle}</a></p>
            </div>
            <img src={`/downloads/${note.slug}.png`} alt='' width='612' height='792' loading='lazy' />
          </article>
        ))}
      </main>
    </PageWrapper>
  )
}

export default FieldNotes
