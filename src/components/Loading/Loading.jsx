import PropTypes from 'prop-types'
import { MicrophoneSVG } from '../../assets/svg'

const Loading = ({ height }) => {
  return (
    <div className='Loading' style={{ height }}>
      <div className='loader-content'>
        <MicrophoneSVG />
        <p>loading...</p>
      </div>
    </div>
  )
}

Loading.propTypes = {
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
}

export default Loading