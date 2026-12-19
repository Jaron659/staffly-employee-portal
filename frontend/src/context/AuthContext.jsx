import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import api, {
  clearStoredToken,
  getStoredToken,
  setStoredToken,
} from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => getStoredToken());
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(() => Boolean(getStoredToken()));

  const clearAuth = useCallback(() => {
    clearStoredToken();
    setToken(null);
    setUser(null);
  }, []);

  const fetchCurrentEmployee = useCallback(async () => {
    const storedToken = getStoredToken();
    if (!storedToken) {
      clearAuth();
      setIsLoading(false);
      return null;
    }

    try {
      const response = await api.get('/employees/me');
      const employeeData = response.data?.data;
      setUser(employeeData);
      setToken(storedToken);
      return employeeData;
    } catch {
      clearAuth();
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [clearAuth]);

  // Restore user session on initial load if a token is present in localStorage
  useEffect(() => {
    if (getStoredToken()) {
      fetchCurrentEmployee();
    } else {
      setIsLoading(false);
    }
  }, [fetchCurrentEmployee]);

  // React to 401 unauthorized events emitted by Axios response interceptor
  useEffect(() => {
    const handleUnauthorized = () => {
      clearAuth();
    };

    window.addEventListener('staffly:unauthorized', handleUnauthorized);
    return () => {
      window.removeEventListener('staffly:unauthorized', handleUnauthorized);
    };
  }, [clearAuth]);

  // Sync logout across browser tabs if localStorage is cleared
  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === 'staffly_token' && !event.newValue) {
        setToken(null);
        setUser(null);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const login = useCallback((newToken, employee) => {
    setStoredToken(newToken);
    setToken(newToken);
    setUser(employee);
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      // Logout must always succeed client-side even if the network request fails
    } finally {
      clearAuth();
    }
  }, [clearAuth]);

  const value = {
    user,
    token,
    isAuthenticated: Boolean(token && user),
    isLoading,
    login,
    logout,
    refreshProfile: fetchCurrentEmployee,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
