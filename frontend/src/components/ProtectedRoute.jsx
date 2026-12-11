import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProtectedRoute({ children, admin = false }) {
  const { auth } = useAuth();
  if (!auth) return <Navigate to="/auth" replace />;
  if (admin && auth.role !== 'admin') return <Navigate to="/" replace />;
  return children;
}

