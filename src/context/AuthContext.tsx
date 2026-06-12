import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { api } from '../api/client';
import { registerUser } from '../api/auth';

export interface User {
  id: string;
  school_id: string;
  role_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  avatar_url?: string;
  is_active: boolean;
}

export interface RegisterData {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  phone?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem('user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const users = await api.getAll<User & { password_hash: string }>('/api/users', {
      email: email.toLowerCase(),
    });

    const found = users.find(
      (u) => u.email === email.toLowerCase() && u.password_hash === password && u.is_active
    );

    if (!found) {
      throw new Error('Invalid email or password');
    }

    const { password_hash: _, ...userData } = found;
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));

    try {
      await api.update('/api/users', found.id, {
        last_login_at: new Date().toISOString(),
      });
    } catch {
      // non-blocking
    }
  };

  const register = async (data: RegisterData) => {
    await registerUser(data);
    await login(data.email, data.password);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, isLoading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
