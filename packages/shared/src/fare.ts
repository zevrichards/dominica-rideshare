import { FARE_BASE_XCD, FARE_PER_KM_XCD, FARE_PER_MIN_XCD } from './constants';
import type { GeoPoint, VehicleTier } from './types';

const EARTH_RADIUS_KM = 6371;

export function haversineDistanceKm(a: GeoPoint, b: GeoPoint): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);

  const sinDLat = Math.sin(dLat / 2);
  const sinDLng = Math.sin(dLng / 2);
  const h = sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLng * sinDLng;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(h));
}

export function estimateFareXCD(distanceKm: number, durationMin: number, tierMultiplier = 1): number {
  const fare = FARE_BASE_XCD + FARE_PER_KM_XCD * distanceKm + FARE_PER_MIN_XCD * durationMin;
  return Math.round(fare * tierMultiplier * 100) / 100;
}

export const VEHICLE_TIERS: VehicleTier[] = [
  { id: 'economy', label: 'Economy', description: 'Affordable everyday rides', multiplier: 1, capacity: 4 },
  { id: 'comfort', label: 'Comfort', description: 'Newer cars, extra legroom', multiplier: 1.3, capacity: 4 },
  { id: 'xl', label: 'XL', description: 'Bigger vehicles, up to 6 seats', multiplier: 1.6, capacity: 6 },
];
