import { Navigate, useLocation } from 'react-router-dom'
import { collectionPath } from '../../constants/earnit'

export default function LegacyExerciseRedirect() {
  const { search, hash, state } = useLocation()
  return <Navigate to={{ pathname: collectionPath, search, hash }} state={state} replace />
}
