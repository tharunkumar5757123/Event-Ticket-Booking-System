import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const stored = localStorage.getItem('gather_auth');
    return stored ? JSON.parse(stored) : null;
  });

  const value = useMemo(() => ({
    auth,
    login(data) {
      localStorage.setItem('gather_token', data.token);
      localStorage.setItem('gather_auth', JSON.stringify(data.user));
      setAuth(data.user);
    },
    logout() {
      localStorage.removeItem('gather_token');
      localStorage.removeItem('gather_auth');
      setAuth(null);
    }
  }), [auth]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

