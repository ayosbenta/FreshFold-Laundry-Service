
import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import { User, UserType } from '../types';
import { MOCK_USERS } from '../data';

interface AuthContextType {
  user: User | null;
  login: (email: string, userType: UserType) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const storedUser = localStorage.getItem('laundry_user');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const login = useCallback((email: string, userType: UserType): boolean => {
    const foundUser = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase() && u.user_type === userType);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('laundry_user', JSON.stringify(foundUser));
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('laundry_user');
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
