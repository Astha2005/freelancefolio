import { createContext, useContext, useEffect, useState } from 'react';
import { api } from './api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('freelancefolio_token');
    if (!token) {
      setLoading(false);
      return;
    }
    api('/api/auth/me')
      .then(({ user }) => setUser(user))
      .catch(() => localStorage.removeItem('freelancefolio_token'))
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    const data = await api('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
    localStorage.setItem('freelancefolio_token', data.token);
    setUser(data.user);
  };

  const register = async (name, email, password) => {
    const data = await api('/api/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) });
    localStorage.setItem('freelancefolio_token', data.token);
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem('freelancefolio_token');
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
