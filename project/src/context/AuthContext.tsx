import React, { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import type { User, AuthState } from '../types';
import { generateId } from '../utils/helpers';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  forgotPassword: (email: string) => Promise<boolean>;
  resetPassword: (token: string, newPassword: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = 'community_decision_auth';
const USERS_KEY = 'community_decision_users';
const RESET_TOKENS_KEY = 'community_decision_reset_tokens';

interface StoredUser extends User {
  password: string;
}

const DEMO_USER: StoredUser = {
  id: 'demo-user-001',
  name: 'Demo User',
  email: 'demo@example.com',
  password: 'password',
  createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const user = JSON.parse(stored) as User;
        setState({ user, isAuthenticated: true, isLoading: false });
      } catch {
        setState({ user: null, isAuthenticated: false, isLoading: false });
      }
    } else {
      setState({ user: null, isAuthenticated: false, isLoading: false });
    }
  }, []);

  const getUsers = useCallback((): StoredUser[] => {
    const stored = localStorage.getItem(USERS_KEY);
    if (stored) {
      try {
        const users = JSON.parse(stored) as StoredUser[];
        if (!users.some((u) => u.email === DEMO_USER.email)) {
          users.push(DEMO_USER);
          localStorage.setItem(USERS_KEY, JSON.stringify(users));
        }
        return users;
      } catch {
        localStorage.setItem(USERS_KEY, JSON.stringify([DEMO_USER]));
        return [DEMO_USER];
      }
    }
    localStorage.setItem(USERS_KEY, JSON.stringify([DEMO_USER]));
    return [DEMO_USER];
  }, []);

  const saveUsers = useCallback((users: StoredUser[]) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    setState((prev) => ({ ...prev, isLoading: true }));

    await new Promise((resolve) => setTimeout(resolve, 800));

    const users = getUsers();
    const user = users.find((u) => u.email === email && u.password === password);

    if (user) {
      const { password: _, ...userWithoutPassword } = user;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userWithoutPassword));
      setState({ user: userWithoutPassword, isAuthenticated: true, isLoading: false });
      return true;
    }

    setState({ user: null, isAuthenticated: false, isLoading: false });
    return false;
  }, [getUsers]);

  const signup = useCallback(async (name: string, email: string, password: string): Promise<boolean> => {
    setState((prev) => ({ ...prev, isLoading: true }));

    await new Promise((resolve) => setTimeout(resolve, 800));

    const users = getUsers();
    if (users.some((u) => u.email === email)) {
      setState({ user: null, isAuthenticated: false, isLoading: false });
      return false;
    }

    const newUser: StoredUser = {
      id: generateId(),
      name,
      email,
      password,
      createdAt: new Date().toISOString(),
    };

    saveUsers([...users, newUser]);

    const { password: _, ...userWithoutPassword } = newUser;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userWithoutPassword));
    setState({ user: userWithoutPassword, isAuthenticated: true, isLoading: false });
    return true;
  }, [getUsers, saveUsers]);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState({ user: null, isAuthenticated: false, isLoading: false });
  }, []);

  const forgotPassword = useCallback(async (email: string): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 600));

    const users = getUsers();
    const user = users.find((u) => u.email === email);

    if (user) {
      const tokens = JSON.parse(localStorage.getItem(RESET_TOKENS_KEY) || '[]');
      const token = generateId();
      tokens.push({ email, token, expires: Date.now() + 3600000 });
      localStorage.setItem(RESET_TOKENS_KEY, JSON.stringify(tokens));
      console.log('Reset token generated:', token);
      return true;
    }

    return false;
  }, [getUsers]);

  const resetPassword = useCallback(async (token: string, newPassword: string): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 600));

    const tokens = JSON.parse(localStorage.getItem(RESET_TOKENS_KEY) || '[]');
    const tokenData = tokens.find(
      (t: { token: string; expires: number }) => t.token === token && t.expires > Date.now()
    );

    if (!tokenData) return false;

    const users = getUsers();
    const userIndex = users.findIndex((u) => u.email === tokenData.email);
    if (userIndex === -1) return false;

    users[userIndex].password = newPassword;
    saveUsers(users);

    const updatedTokens = tokens.filter((t: { token: string }) => t.token !== token);
    localStorage.setItem(RESET_TOKENS_KEY, JSON.stringify(updatedTokens));

    return true;
  }, [getUsers, saveUsers]);

  return (
    <AuthContext.Provider value={{ ...state, login, signup, logout, forgotPassword, resetPassword }}>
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
