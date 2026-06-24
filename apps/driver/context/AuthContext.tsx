import { createContext, ReactNode, useContext, useMemo, useState } from 'react';
import type { DriverProfile } from '@dominica-rideshare/shared';

type AuthContextValue = {
  driver: DriverProfile | null;
  requestOtp: (phone: string) => Promise<void>;
  verifyOtp: (phone: string, code: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [driver, setDriver] = useState<DriverProfile | null>(null);

  const value = useMemo<AuthContextValue>(
    () => ({
      driver,
      // Placeholder until Firebase phone auth + driver verification flow is wired up.
      requestOtp: async (_phone: string) => {
        await new Promise((r) => setTimeout(r, 600));
      },
      verifyOtp: async (phone: string, _code: string) => {
        await new Promise((r) => setTimeout(r, 600));
        setDriver({
          id: 'mock-driver-1',
          name: 'Anderson J.',
          phone,
          vehicle: { make: 'Toyota', model: 'Corolla', plate: 'DOM 4521' },
          isOnline: false,
          verified: true,
        });
      },
      logout: () => setDriver(null),
    }),
    [driver]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
