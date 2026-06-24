import { createContext, ReactNode, useContext, useMemo, useState } from 'react';
import type { RiderProfile } from '@dominica-rideshare/shared';

type AuthContextValue = {
  rider: RiderProfile | null;
  requestOtp: (phone: string) => Promise<void>;
  verifyOtp: (phone: string, code: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [rider, setRider] = useState<RiderProfile | null>(null);

  const value = useMemo<AuthContextValue>(
    () => ({
      rider,
      // Placeholder until Firebase phone auth is wired up — any code is accepted.
      requestOtp: async (_phone: string) => {
        await new Promise((r) => setTimeout(r, 600));
      },
      verifyOtp: async (phone: string, _code: string) => {
        await new Promise((r) => setTimeout(r, 600));
        setRider({ id: 'mock-rider-1', name: 'Rider', phone });
      },
      logout: () => setRider(null),
    }),
    [rider]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
