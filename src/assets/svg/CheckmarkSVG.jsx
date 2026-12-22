import PropTypes from 'prop-types'
const CheckmarkSVG = ({ className }) => {
  return (
    <svg className={className} width="15px" height="15px" viewBox="0 0 1024 1024"  version="1.1" xmlns="http://www.w3.org/2000/svg"><path d="M866.133333 258.133333L362.666667 761.6l-204.8-204.8L98.133333 618.666667 362.666667 881.066667l563.2-563.2z" fill="#43A047" /></svg>
  )
}

CheckmarkSVG.propTypes = {
  className: PropTypes.string,
}

export default CheckmarkSVG
