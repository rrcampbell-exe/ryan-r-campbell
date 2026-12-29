import { PageWrapper } from '../../components'
import { PROFESSIONAL_TITLE } from '../../constants/site'
import { useDocumentTitle, useMetaTags } from '../../hooks'
import './FieldNotes.css'

const title = 'Field Notes | Ryan R. Campbell'
const description = 'Free, fillable worksheets to go with the essays and podcast episodes of R: On Everything.'
const entries = import.meta.glob('../../content/field-notes/*.json', { eager: true, import: 'default' })
const notes = Object.entries(entries).map(([path, entry]) => ({
  ...entry,
  slug: path.split('/').pop().slice(0, -5),
})).sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))

const centralDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'America/Chicago' })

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
                  ? <>{note.sourceType} · <time dateTime={note.release}>{centralDate.format(Date.parse(note.release))}</time> · <em>{note.sourceTitle}</em></>
                  : <>From <a href={note.sourceUrl}>{note.sourceTitle}</a></>}
              </p>
              {note.related?.map(essay => (
                <p key={essay.url} className='field-notes__source'>Related essay · <a href={essay.url}>{essay.title}</a></p>
              ))}
            </div>
            <img src={`/downloads/${note.slug}.png`} alt='' width='612' height='792' loading='lazy' />
          </article>
        ))}
      </main>
    </PageWrapper>
  )
}

export default FieldNotes
