import { Link, useLocation } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { collectionPath } from '../../constants/earnit'

export default function ExerciseLinks({ other }: { other: { path: string, name: string } }) {
  const { search } = useLocation()
  const params = new URLSearchParams(search)
  // The timing override is specific to the current run of Park Once.
  params.delete('first')
  const referral = params.toString()
  return (
    <nav className='fc-actions' aria-label='More exercises'>
      <Link to={{ pathname: collectionPath, search: referral, hash: '#exercises' }}>
        <ArrowLeft size={18} aria-hidden='true' /> All exercises
      </Link>
      <Link to={{ pathname: other.path, search: referral }}>
        Try {other.name} <ArrowRight size={18} aria-hidden='true' />
      </Link>
    </nav>
  )
}
