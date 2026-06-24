import { createContext, ReactNode, useContext, useMemo, useState } from 'react';
import type { PaymentMethod } from '@dominica-rideshare/shared';

export type IncomingTrip = {
  pickup: string;
  dropoff: string;
  fareEstimateXCD: number;
  paymentMethod: PaymentMethod;
  riderName: string;
};

type TripStage = 'idle' | 'requested' | 'to_pickup' | 'in_progress' | 'completed';

type TripContextValue = {
  isOnline: boolean;
  stage: TripStage;
  trip: IncomingTrip | null;
  setOnline: (online: boolean) => void;
  simulateIncomingRequest: () => void;
  acceptTrip: () => void;
  declineTrip: () => void;
  advanceTrip: () => void;
  completeTrip: () => void;
};

const TripContext = createContext<TripContextValue | undefined>(undefined);

// Mock incoming request until live dispatch/matching is wired up.
const MOCK_TRIP: IncomingTrip = {
  pickup: 'Portsmouth',
  dropoff: 'Roseau',
  fareEstimateXCD: 58,
  paymentMethod: 'cash',
  riderName: 'Keisha M.',
};

export function TripProvider({ children }: { children: ReactNode }) {
  const [isOnline, setIsOnline] = useState(false);
  const [stage, setStage] = useState<TripStage>('idle');
  const [trip, setTrip] = useState<IncomingTrip | null>(null);

  const value = useMemo<TripContextValue>(
    () => ({
      isOnline,
      stage,
      trip,
      setOnline: (online) => {
        setIsOnline(online);
        if (!online) {
          setStage('idle');
          setTrip(null);
        }
      },
      simulateIncomingRequest: () => {
        setTrip(MOCK_TRIP);
        setStage('requested');
      },
      acceptTrip: () => setStage('to_pickup'),
      declineTrip: () => {
        setTrip(null);
        setStage('idle');
      },
      advanceTrip: () => setStage('in_progress'),
      completeTrip: () => {
        setStage('completed');
      },
    }),
    [isOnline, stage, trip]
  );

  return <TripContext.Provider value={value}>{children}</TripContext.Provider>;
}

export function useTrip() {
  const ctx = useContext(TripContext);
  if (!ctx) throw new Error('useTrip must be used within TripProvider');
  return ctx;
}
