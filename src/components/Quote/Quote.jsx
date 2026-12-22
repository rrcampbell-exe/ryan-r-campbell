import PropTypes from 'prop-types'
import { QuotesSVG } from '../../assets/svg'

const Quote = ({ text }) => {
  return (
    <div className='Quote'>
      <div>
        <QuotesSVG />
        <h3><em>{text}</em></h3>
      </div>
    </div>
  )
}

Quote.propTypes = {
  text: PropTypes.node,
}

export default Quote
