import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from './Button';

/**
 * Slim navy top navigation bar displayed on the protected Employee Dashboard.
 * Delegates Logout clicks to `onRequestLogout` so a single confirmation modal
 * guards every logout action.
 */
const Navbar = ({ firstName, onRequestLogout }) => {
  const { user } = useAuth();
  const displayFirstName = firstName || user?.firstName || '';

  return (
    <header className="navbar">
      <nav className="navbar-inner" aria-label="Primary navigation">
        <Link to="/home" className="brand-link">
          <span className="brand-mark" aria-hidden="true">
            S
          </span>
          <span>Staffly</span>
        </Link>

        <div className="nav-actions">
          {displayFirstName && (
            <span className="nav-greeting">{displayFirstName}</span>
          )}
          <Button
            variant="nav-logout"
            size="sm"
            onClick={onRequestLogout}
          >
            Logout
          </Button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
