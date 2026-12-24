import { NAV_LINKS, PROFESSIONAL_TITLE } from '../../constants/site'
import { Link, useLocation } from 'react-router-dom'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  const { pathname } = useLocation()
  const footerId = pathname === '/contact' ? 'site-footer' : 'contact'

  return (
    <footer className='Footer' id={footerId}>
      <div className='footer-inner'>
        <div className='footer-brand'>
          <Link to='/' className='footer-wordmark' aria-label='Home'>
            ryan r<span className='footer-dot'>.</span> campbell
          </Link>
          <p className='footer-tagline'>{PROFESSIONAL_TITLE.toLowerCase()}.</p>
          <p className='footer-signoff'>Keep curious.</p>
        </div>

        <nav className='footer-nav' aria-label='Footer navigation'>
          <span className='footer-nav-label'>Navigate</span>
          <ul>
            {NAV_LINKS.map(({ to, href, label }) => {
              const name = label[0].toUpperCase() + label.slice(1)
              return (
                <li key={label}>
                  {to ? <Link to={to}>{name}</Link> : <a href={href} target='_blank' rel='noopener noreferrer'>{name}</a>}
                </li>
              )
            })}
            <li><Link to='/resume'>Résumé</Link></li>
            <li><Link to='/ai'>AI Philosophy</Link></li>
          </ul>
        </nav>

        <div className='footer-connect'>
          <span className='footer-nav-label'>Connect</span>
          <ul>
            <li>
              <a
                href='https://www.linkedin.com/in/ryan-r-campbell/'
                target='_blank'
                rel='noopener noreferrer'
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href='https://github.com/rrcampbell-exe'
                target='_blank'
                rel='noopener noreferrer'
              >
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className='footer-bottom'>
        <span>© 2012 – {currentYear} Ryan R. Campbell</span>
      </div>
    </footer>
  )
}

export default Footer
