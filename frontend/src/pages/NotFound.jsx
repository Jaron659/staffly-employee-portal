import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NotFound = () => {
  const { isAuthenticated } = useAuth();

  return (
    <main className="page-center">
      <div className="status-card">
        <span className="not-found-code">404</span>
        <h1 className="status-heading">Page not found</h1>
        <p className="status-text">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link
          to={isAuthenticated ? '/home' : '/login'}
          className="btn btn-primary"
        >
          {isAuthenticated ? 'Back to Dashboard' : 'Go to Login'}
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
