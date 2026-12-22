import PropTypes from 'prop-types'
const TextAndImage = ({ jsx, src, caption, imageOnLeft, alt }) => {
  return (
    <div className={`Text-And-Image-Container ${imageOnLeft ? 'image-on-left' : ''}`}>
      <div className='text-block' dangerouslySetInnerHTML={{ __html: jsx }} />
      <div className='image-block'>
        <img src={src} alt={alt} />
        <div className='caption-container'>
          <span>{caption}</span>
        </div>
      </div>
    </div>
  )
}

TextAndImage.propTypes = {
  jsx: PropTypes.string,
  src: PropTypes.string,
  caption: PropTypes.node,
  imageOnLeft: PropTypes.bool,
  alt: PropTypes.string,
}

export default TextAndImage
