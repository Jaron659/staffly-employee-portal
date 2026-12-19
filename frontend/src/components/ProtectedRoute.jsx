import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getStoredToken } from '../services/api';

/**
 * Guards private routes against unauthenticated access.
 * Renders a cream-toned skeleton while verifying a stored session.
 */
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const hasToken = Boolean(getStoredToken());

  if (isLoading) {
    return (
      <div className="app-shell">
        <main className="dashboard-main" aria-busy="true" aria-label="Verifying session">
          <div className="dashboard-header">
            <div className="skeleton skeleton-title" style={{ marginBottom: '0.5rem' }} />
            <div className="skeleton skeleton-subtitle" />
          </div>
          <div className="profile-card">
            <div className="skeleton-header">
              <div className="skeleton skeleton-avatar" />
              <div className="skeleton-lines">
                <div className="skeleton skeleton-title" />
                <div className="skeleton skeleton-subtitle" />
              </div>
            </div>
            <div className="skeleton-grid">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div key={item} className="skeleton-cell">
                  <div className="skeleton skeleton-label" />
                  <div className="skeleton skeleton-value" />
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!isAuthenticated || !hasToken) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
