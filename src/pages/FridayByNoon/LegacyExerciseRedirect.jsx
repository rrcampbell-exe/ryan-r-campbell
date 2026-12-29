import { Navigate, useLocation } from 'react-router-dom'

export default function LegacyExerciseRedirect() {
  const { search, hash, state } = useLocation()
  return <Navigate to={{ pathname: '/earnit', search, hash }} state={state} replace />
}
