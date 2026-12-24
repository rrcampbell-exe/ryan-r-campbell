import { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PageWrapper } from '../../components'
import { PROFESSIONAL_TITLE, SITE_MARK } from '../../constants/site'
import { useDocumentTitle } from '../../hooks'

const NotFound = () => {
  const navigate = useNavigate()
  const main = useRef(null)
  useDocumentTitle('Page not found | Ryan R. Campbell')

  useEffect(() => {
    main.current?.focus()
  }, [])

  return (
    <PageWrapper pageTitle={PROFESSIONAL_TITLE}>
      <main
        ref={main}
        id='main-content'
        className='not-found-page'
        tabIndex={-1}
        aria-labelledby='not-found-title'
        onKeyDown={event => {
          if (event.key === 'Escape') navigate('/')
        }}
      >
        <div className='not-found-card'>
          <div className='image-container'>
            <img src='/2024-ryan-r-campbell-with-hat-on-outdoors.jpg' alt='' />
            <img className='site-mark' src={SITE_MARK} alt='' />
            <img src='/ryan-r-campbell-bookshelf-background.jpg' alt='' />
          </div>
          <h1 id='not-found-title'>Page not found</h1>
          <p>The page you’re looking for may have moved.</p>
          <div className='not-found-actions'>
            <Link to='/' className='btn-primary'>Return home</Link>
            <Link to='/contact' className='btn-secondary'>Contact me</Link>
          </div>
        </div>
      </main>
    </PageWrapper>
  )
}

export default NotFound
