'use client';

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { currentSession, sessionEvent, saveSession } from '@/services/api';
import type { User } from '@/types/user';

const AuthContext = createContext<
  { user: User | null; logout: () => void } | undefined
>(undefined);

function subscribe(update: () => void) {
  window.addEventListener(sessionEvent, update);
  return () => window.removeEventListener(sessionEvent, update);
}
function snapshot() {
  return JSON.stringify(currentSession()?.user ?? null);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const raw = useSyncExternalStore(subscribe, snapshot, () => 'null');
  const account = JSON.parse(raw);
  const user = account
    ? { name: account.username, email: account.email }
    : null;
  return (
    <AuthContext.Provider value={{ user, logout: () => saveSession(null) }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('AuthProvider is required');
  return context;
}
