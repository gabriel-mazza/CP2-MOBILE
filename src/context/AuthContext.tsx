import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, TreatmentPreference } from '../types/user';

const users: User[] = [
  { id: 1, username: 'admin', password: '123', role: 'admin', name: 'Administrador' },
  { id: 2, username: 'user', password: '123', role: 'user', name: 'Usuário Comum' },
];

const AUTH_KEY = '@taskflow:auth';
const TREATMENT_KEY = '@taskflow:treatment';

interface AuthContextData {
  user: User | null;
  isLoading: boolean;
  treatment: TreatmentPreference;
  login: (username: string, password: string) => Promise<'admin' | 'user' | null>;
  logout: () => Promise<void>;
  setTreatment: (t: TreatmentPreference) => void;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [treatment, setTreatmentState] = useState<TreatmentPreference>('Sr.');

  useEffect(() => {
    AsyncStorage.getItem(AUTH_KEY).then((json) => {
      if (json) setUser(JSON.parse(json) as User);
      setIsLoading(false);
    });
    AsyncStorage.getItem(TREATMENT_KEY).then((t) => {
      if (t) setTreatmentState(t as TreatmentPreference);
    });
  }, []);

  const login = async (username: string, password: string): Promise<'admin' | 'user' | null> => {
    const found = users.find((u) => u.username === username && u.password === password);
    if (!found) return null;
    await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(found));
    setUser(found);
    return found.role;
  };

  const logout = async () => {
    await AsyncStorage.removeItem(AUTH_KEY);
    setUser(null);
  };

  const setTreatment = (t: TreatmentPreference) => {
    setTreatmentState(t);
    AsyncStorage.setItem(TREATMENT_KEY, t);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, treatment, login, logout, setTreatment }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
