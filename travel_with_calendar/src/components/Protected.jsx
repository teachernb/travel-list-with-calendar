import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/context';

const ProtectedRoute = ({ children }) => {
  const { isLogged } = useAuth();

  if (!isLogged) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;