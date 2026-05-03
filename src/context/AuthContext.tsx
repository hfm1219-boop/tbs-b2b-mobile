import React, { createContext, useContext, useState, useEffect } from 'react';
import { tbsApi } from '../lib/tbsApi';

interface User {
  id: string;
  name: string;
  nit: string;
  email: string;
  phone: string;
  address: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (credentials: any) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Mock SecureStore for Web Environments
const isWeb = typeof window !== 'undefined';
const storage = {
  setItemAsync: async (key: string, value: string) => {
    if (isWeb) localStorage.setItem(key, value);
    else {
      const SecureStore = await import('expo-secure-store');
      await SecureStore.setItemAsync(key, value);
    }
  },
  getItemAsync: async (key: string) => {
    if (isWeb) return localStorage.getItem(key);
    const SecureStore = await import('expo-secure-store');
    return await SecureStore.getItemAsync(key);
  },
  deleteItemAsync: async (key: string) => {
    if (isWeb) localStorage.removeItem(key);
    else {
      const SecureStore = await import('expo-secure-store');
      await SecureStore.deleteItemAsync(key);
    }
  }
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadSession = async () => {
      try {
        const storedToken = await storage.getItemAsync('tbs_token');
        const storedUser = await storage.getItemAsync('tbs_user');
        if (storedToken && storedUser) {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));
        }
      } catch (e) {
        console.error('Error loading session', e);
      } finally {
        setIsLoading(false);
      }
    };
    loadSession();
  }, []);

  const login = async (credentials: any) => {
    setIsLoading(true);
    try {
      const response: any = await tbsApi.loginB2B(credentials);
      setToken(response.token);
      setUser(response.user);
      await storage.setItemAsync('tbs_token', response.token);
      await storage.setItemAsync('tbs_user', JSON.stringify(response.user));
    } catch (e) {
      console.error('Login failed', e);
      throw e;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setToken(null);
    setUser(null);
    await storage.deleteItemAsync('tbs_token');
    await storage.deleteItemAsync('tbs_user');
  };

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
