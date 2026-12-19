import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import ConfirmLogoutModal from '../components/ConfirmLogoutModal';
import Navbar from '../components/Navbar';
import ProfileCard from '../components/ProfileCard';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Home = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState(user);
  const [isFetching, setIsFetching] = useState(true);
  const [fetchError, setFetchError] = useState('');
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const loadProfile = useCallback(async () => {
    setIsFetching(true);
    setFetchError('');

    try {
      const response = await api.get('/employees/me');
      setEmployee(response.data?.data);
    } catch (error) {
      if (error.response?.status === 401) {
        navigate('/login', { replace: true });
        return;
      }
      setFetchError(
        error.response?.data?.message ||
          'We could not load your employee profile right now. Please try again.'
      );
    } finally {
      setIsFetching(false);
    }
  }, [navigate]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const handleRequestLogout = useCallback(() => {
    setIsLogoutModalOpen(true);
  }, []);

  const handleCancelLogout = useCallback(() => {
    if (!isLoggingOut) {
      setIsLogoutModalOpen(false);
    }
  }, [isLoggingOut]);

  const handleConfirmLogout = useCallback(async () => {
    setIsLoggingOut(true);
    await logout();
    setIsLoggingOut(false);
    setIsLogoutModalOpen(false);
    navigate('/login', { replace: true });
  }, [logout, navigate]);

  return (
    <div className="app-shell">
      <Navbar
        firstName={employee?.firstName || user?.firstName}
        onRequestLogout={handleRequestLogout}
      />

      <main className="dashboard-main">
        {isFetching ? (
          <div aria-busy="true" aria-label="Loading employee profile">
            <div className="dashboard-header">
              <div
                className="skeleton skeleton-title"
                style={{ maxWidth: '240px', height: '32px', marginBottom: '0.5rem' }}
              />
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
          </div>
        ) : fetchError ? (
          <div className="status-card" role="alert">
            <h1 className="status-heading">Could not load profile</h1>
            <p className="status-text">{fetchError}</p>
            <div className="status-actions">
              <Button variant="primary" onClick={loadProfile}>
                Retry
              </Button>
              <Button variant="secondary" onClick={handleRequestLogout}>
                Logout
              </Button>
            </div>
          </div>
        ) : employee ? (
          <>
            <header className="dashboard-header">
              <h1 className="dashboard-title">Welcome, {employee.firstName}</h1>
              <p className="dashboard-subtitle">
                Your employee details and contact information at a glance.
              </p>
            </header>

            <ProfileCard employee={employee} />
          </>
        ) : null}
      </main>

      <ConfirmLogoutModal
        isOpen={isLogoutModalOpen}
        onCancel={handleCancelLogout}
        onConfirm={handleConfirmLogout}
        isLoading={isLoggingOut}
      />
    </div>
  );
};

export default Home;
