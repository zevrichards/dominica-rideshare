import { createContext, ReactNode, useContext, useMemo, useState } from 'react';
import type { PaymentMethod, RideStatus, VehicleTier } from '@dominica-rideshare/shared';
import { estimateFareXCD, haversineDistanceKm } from '@dominica-rideshare/shared';

export type ActiveRide = {
  pickup: string;
  dropoff: string;
  tier: VehicleTier;
  paymentMethod: PaymentMethod;
  fareEstimateXCD: number;
  status: RideStatus;
  driverName?: string;
  driverVehicle?: string;
  driverEtaMin?: number;
};

// Mock coordinates/duration until geocoding + routing are wired up.
const MOCK_PICKUP = { lat: 15.5775, lng: -61.348 };
const MOCK_DROPOFF = { lat: 15.3092, lng: -61.379 };
const MOCK_DURATION_MIN = 35;

type RideContextValue = {
  ride: ActiveRide | null;
  distanceKm: number;
  durationMin: number;
  estimateForTier: (tier: VehicleTier) => number;
  requestRide: (params: { pickup: string; dropoff: string; tier: VehicleTier; paymentMethod: PaymentMethod }) => void;
  advanceStatus: () => void;
  cancelRide: () => void;
  clearRide: () => void;
};

const RideContext = createContext<RideContextValue | undefined>(undefined);

const STATUS_ORDER: RideStatus[] = ['requested', 'matched', 'en_route', 'in_progress', 'completed'];

export function RideProvider({ children }: { children: ReactNode }) {
  const [ride, setRide] = useState<ActiveRide | null>(null);
  const distanceKm = useMemo(() => haversineDistanceKm(MOCK_PICKUP, MOCK_DROPOFF), []);

  const value = useMemo<RideContextValue>(
    () => ({
      ride,
      distanceKm,
      durationMin: MOCK_DURATION_MIN,
      estimateForTier: (tier) => estimateFareXCD(distanceKm, MOCK_DURATION_MIN, tier.multiplier),
      requestRide: ({ pickup, dropoff, tier, paymentMethod }) => {
        setRide({
          pickup,
          dropoff,
          tier,
          paymentMethod,
          fareEstimateXCD: estimateFareXCD(distanceKm, MOCK_DURATION_MIN, tier.multiplier),
          status: 'requested',
        });
      },
      advanceStatus: () => {
        setRide((prev) => {
          if (!prev) return prev;
          const idx = STATUS_ORDER.indexOf(prev.status);
          const next = STATUS_ORDER[Math.min(idx + 1, STATUS_ORDER.length - 1)];
          const driverDetails =
            next === 'matched'
              ? { driverName: 'Anderson J.', driverVehicle: 'White Toyota Corolla · DOM 4521', driverEtaMin: 4 }
              : {};
          return { ...prev, status: next, ...driverDetails };
        });
      },
      cancelRide: () => setRide((prev) => (prev ? { ...prev, status: 'cancelled' } : prev)),
      clearRide: () => setRide(null),
    }),
    [ride, distanceKm]
  );

  return <RideContext.Provider value={value}>{children}</RideContext.Provider>;
}

export function useRide() {
  const ctx = useContext(RideContext);
  if (!ctx) throw new Error('useRide must be used within RideProvider');
  return ctx;
}
