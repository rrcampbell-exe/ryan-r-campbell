import { PageWrapper } from '../../components'
import { PROFESSIONAL_TITLE, PUBLICATION } from '../../constants/site'
import { useDocumentTitle, useMetaTags } from '../../hooks'
import './FieldNotes.css'

const title = 'Field Notes | Ryan R. Campbell'
const description = 'Free, fillable worksheets to go with the essays and podcast episodes of R: On Everything.'
const notes = [
  {
    slug: 'did-the-fix-work',
    title: 'Did the fix work?',
    topic: 'Community impact',
    summary: 'A resident said mud from construction trucks made it hard to see the lane markings at night. The developer reported adding a second street sweeper. Could she see the lines afterward?',
    exercise: 'Pick one decision you made. Write down what the people affected asked you to change, who will check back with them, and when.',
    format: '1 page · Fillable PDF',
    sourceTitle: 'How Do You Unsubscribe From Truck Traffic?',
    sourceUrl: PUBLICATION + 'p/openai-saline-data-center',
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
              <p className='field-notes__source'>From <a href={note.sourceUrl}>{note.sourceTitle}</a></p>
            </div>
            <img src={`/downloads/${note.slug}.png`} alt='' width='612' height='792' loading='lazy' />
          </article>
        ))}
      </main>
    </PageWrapper>
  )
}

export default FieldNotes
