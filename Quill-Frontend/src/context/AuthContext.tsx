import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { jwtDecode } from 'jwt-decode';

interface User {
  email: string;
  sub: string;
}

interface AuthContextType {
  token: string | null;
  user: User | null;
  login: (token: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedToken = sessionStorage.getItem('quill_token');
    if (storedToken) {
      try {
        const decoded = jwtDecode<User>(storedToken);
        setToken(storedToken);
        setUser(decoded);
      } catch (error) {
        console.error('Invalid token', error);
        sessionStorage.removeItem('quill_token');
      }
    }
  }, []);

  const login = (newToken: string) => {
    sessionStorage.setItem('quill_token', newToken);
    setToken(newToken);
    try {
      const decoded = jwtDecode<User>(newToken);
      setUser(decoded);
    } catch (e) {
      console.error(e);
    }
  };

  const logout = () => {
    sessionStorage.removeItem('quill_token');
    setToken(null);
    setUser(null);
    if (window.location.pathname !== '/auth') {
       window.location.href = '/auth';
    }
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
