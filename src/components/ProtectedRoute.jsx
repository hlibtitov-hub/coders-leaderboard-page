import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

// Ensures the user is authenticated before displaying the requested content.
// If the user is not authenticated, they are redirected to the sign-in page.
export default function ProtectedRoute({ children }) {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated)

  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />
  }

  return children
}
