import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import './IllustratedLink.scss'

const IllustratedLink = ({ href, image, imageHeight, label, title, description, action }) => {
  const content = (
    <>
      <img src={image} width='1120' height={imageHeight} alt='' loading='lazy' decoding='async' />
      <span className='illustrated-link__copy'>
        <span className='section-label'>{label}</span>
        <span className='illustrated-link__title'>{title}</span>
        <span>{description}</span>
        <span className='illustrated-link__action'>{action}<span aria-hidden='true'>&nbsp;→</span></span>
      </span>
    </>
  )

  return href.startsWith('https://')
    ? <a className='illustrated-link' href={href}>{content}</a>
    : <Link className='illustrated-link' to={href}>{content}</Link>
}

IllustratedLink.propTypes = {
  href: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  imageHeight: PropTypes.number.isRequired,
  label: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  action: PropTypes.string.isRequired,
}

export default IllustratedLink
