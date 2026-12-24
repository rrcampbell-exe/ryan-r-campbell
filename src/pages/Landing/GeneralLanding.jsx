import { PODCAST_PLAYER, PROFESSIONAL_TITLE, PUBLICATION } from '../../constants/site'
import ForthcomingBooks from '../../components/Books/ForthcomingBooks'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Books, BlogTeaser, PageWrapper } from '../../components'
import { useDocumentTitle, useMetaTags } from '../../hooks'
import ReactModal from 'react-modal'
import PropTypes from 'prop-types'

const description = 'Ryan R. Campbell is an author and technologist exploring work, creativity, and the strange business of being human. He hosts R: On Everything.'

const GeneralLanding = ({ pageNotFound }) => {
  const navigate = useNavigate()
  const [latestEssayLink, setLatestEssayLink] = useState(null)
  useDocumentTitle('Ryan R. Campbell')
  useMetaTags([
    { type: 'name', name: 'description', content: description },
    { type: 'property', name: 'og:title', content: 'Ryan R. Campbell' },
    { type: 'property', name: 'og:description', content: description },
    { type: 'property', name: 'twitter:title', content: 'Ryan R. Campbell' },
    { type: 'property', name: 'twitter:description', content: description },
  ])

  return (
    <PageWrapper pageTitle={PROFESSIONAL_TITLE}>

      <main id='main-content' tabIndex={-1} className='General-landing'>
        <section className='editorial-hero'>
          <div className='editorial-hero__copy'>
            <h1>Ryan R. Campbell</h1>
            <p className='editorial-hero__lede'>
              I&apos;m an author and technologist exploring work, creativity, and the strange business of being human.
            </p>
            <p className='editorial-hero__lede'>
              I write fiction and nonfiction, host <em>R: On Everything</em>, and help organizations make thoughtful use of artificial intelligence.
            </p>
            <div className='editorial-hero__actions'>
              <Link to='/books' className='btn-primary'>Explore my books</Link>
              <Link to='/podcasts' className='btn-secondary'>Listen to the podcast</Link>
              <a
                href={latestEssayLink || PUBLICATION}
                target='_blank'
                rel='noopener noreferrer'
                className='text-link'
              >
                Read my latest essay
              </a>
            </div>
          </div>
          <div className='editorial-hero__art'>
            <img src='./2026-ryan-r-campbell-website-headshot.jpg' alt='Portrait of Ryan R. Campbell' width='1199' height='1312' loading='eager' />
          </div>
        </section>

        <ForthcomingBooks />

        <section className='editorial-feature'>
          <div className='editorial-feature__grid'>
            <h2 className='editorial-feature__wordmark'>
              <img src='/podcasts/r-on-everything-wordmark.png' width='1344' height='256' alt='R: On Everything' />
            </h2>
            <div className='editorial-feature__copy'>
              <p className='section-label'>Podcast</p>
              <p>Each episode follows a question wherever it leads, looking for the possibilities hiding between easy extremes.</p>
              <Link to='/podcasts' className='text-link'>Explore the podcast →</Link>
            </div>
            <iframe title='R: On Everything podcast player' src={PODCAST_PLAYER} height='320' frameBorder='0' width='100%' />
          </div>
        </section>

        <section className='editorial-writing'>
          <div className='editorial-section-heading'>
            <div>
              <p className='section-label'>Writing</p>
              <h2>Latest essays and reflections.</h2>
            </div>
          </div>
          <div className='editorial-writing__grid'>
            <BlogTeaser
              postsQtyToDisplay={2}
              isGeneralLandingPage
              onLatestPostChange={setLatestEssayLink}
              showFallbackArchiveLink={false}
            />
            <iframe
              className='editorial-writing__embed'
              title='Subscribe to Ryan R. Campbell&apos;s blog'
              src={PUBLICATION + 'embed?transparent=1&light=1'}
              width='480'
              height='320'
              frameBorder='0'
              scrolling='no'
            />
          </div>
          <a href={PUBLICATION} target='_blank' rel='noopener noreferrer' className='editorial-section-link text-link'>Browse all essays →</a>
        </section>

        <section className='editorial-books'>
          <div className='editorial-section-heading'>
            <div>
              <p className='section-label'>Books</p>
              <h2>Fiction for a curious world.</h2>
            </div>
          </div>
          <Books hideEmpathy />
          <Link to='/books' className='editorial-section-link text-link'>See all my books →</Link>
        </section>

        <section className='editorial-work-note'>
          <p className='section-label'>Selected work</p>
          <h2>Research, teaching, software, and independent projects.</h2>
          <nav className='editorial-work-note__links' aria-label='Selected work examples'>
            <Link to='/work#ai-adoption-survey' className='text-link'>AI adoption research →</Link>
            <Link to='/work#money-movement-application-migration' className='text-link'>Financial software migration →</Link>
            <Link to='/work#public-projects' className='text-link'>Independent projects →</Link>
          </nav>
        </section>

      </main>

      {/* 404 modal — kept intact */}
      <ReactModal
        isOpen={pageNotFound}
        onRequestClose={() => navigate('/')}
      >
        <div className='modal-content'>
          <h2>Welcome to the new site!</h2>
          <div className='image-container'>
            <img src='./2024-ryan-r-campbell-with-hat-on-outdoors.jpg' alt='' />
            <img src='./round-favicon-2024-ryan-r-campbell.png' alt='' />
            <img src='./ryan-r-campbell-bookshelf-background.jpg' alt='' />
          </div>
          <h3>But we couldn&apos;t find the page you were looking for...</h3>
          <p>It might have been moved as part of a recent site migration.</p>
          <p>
            <Link to='/'>homepage</Link> | <Link to='/contact'>contact</Link>
          </p>
        </div>
      </ReactModal>
    </PageWrapper>
  )
}

export default GeneralLanding

GeneralLanding.propTypes = {
  pageNotFound: PropTypes.bool,
}
