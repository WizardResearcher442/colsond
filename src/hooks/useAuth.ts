import { useState, useCallback } from 'react';
import { User } from '../types';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback((email: string, password: string) => {
    // Simulate login - in real app, this would make API call
    const mockUser: User = {
      id: 1,
      name: email.split('@')[0],
      email,
      isLoggedIn: true
    };
    setUser(mockUser);
    return Promise.resolve(mockUser);
  }, []);

  const signup = useCallback((name: string, email: string, password: string) => {
    // Simulate signup - in real app, this would make API call
    const mockUser: User = {
      id: Date.now(),
      name,
      email,
      isLoggedIn: true
    };
    setUser(mockUser);
    return Promise.resolve(mockUser);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return {
    user,
    login,
    signup,
    logout,
    isAuthenticated: !!user
  };
};