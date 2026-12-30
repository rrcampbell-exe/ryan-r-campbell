import { Link, matchPath, useLocation } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { collectionPath, exercises } from '../../constants/earnit'

export default function ExerciseLinks() {
  const { pathname, search } = useLocation()
  const params = new URLSearchParams(search)
  // The timing override is specific to the current run of Park Once.
  params.delete('first')
  const referral = params.toString()
  return (
    <nav className='fc-actions' aria-label='More exercises'>
      <Link to={{ pathname: collectionPath, search: referral, hash: '#exercises' }}>
        <ArrowLeft size={18} aria-hidden='true' /> All exercises
      </Link>
      {exercises.filter(item => !matchPath(item.path, pathname)).map(item => (
        <Link key={item.path} to={{ pathname: item.path, search: referral }}>
          Try {item.name} <ArrowRight size={18} aria-hidden='true' />
        </Link>
      ))}
    </nav>
  )
}
