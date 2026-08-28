import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, AuthState } from '../types';
import { authApi } from '../services/authApi';
import { initialMockUser } from '../mock/mockData';

interface AuthContextType extends AuthState {
  login: (email: string, pass: string) => Promise<void>;
  register: (name: string, email: string, pass: string, role: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(initialMockUser);
  const [token, setToken] = useState<string | null>('mock_token');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    const storedToken = localStorage.getItem('smart_grid_token');
    if (storedToken) {
      setToken(storedToken);
      authApi.getCurrentUser()
        .then((u) => {
          setUser(u);
          setIsAuthenticated(true);
        })
        .catch(() => {
          // Keep mock user if fails
          setUser(initialMockUser);
          setIsAuthenticated(true);
        })
        .finally(() => setIsLoading(false));
    } else {
      // Default to logged-in mock user for ease of demoing frontend
      setUser(initialMockUser);
      setToken('mock_token_2026');
      setIsAuthenticated(true);
      setIsLoading(false);
    }
  }, []);

  const login = async (email: string, pass: string) => {
    setIsLoading(true);
    try {
      const res = await authApi.login(email, pass);
      setUser(res.user);
      setToken(res.token);
      setIsAuthenticated(true);
      localStorage.setItem('smart_grid_token', res.token);
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name: string, email: string, pass: string, role: string) => {
    setIsLoading(true);
    try {
      const res = await authApi.register(name, email, pass, role);
      setUser(res.user);
      setToken(res.token);
      setIsAuthenticated(true);
      localStorage.setItem('smart_grid_token', res.token);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setIsAuthenticated(false);
    localStorage.removeItem('smart_grid_token');
  };

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
