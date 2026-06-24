import { haversineDistanceKm, type DriverProfile, type GeoPoint } from "@dominica-rideshare/shared";

export function findNearestOnlineDriver(
  drivers: Map<string, DriverProfile>,
  pickup: GeoPoint
): DriverProfile | undefined {
  let nearest: DriverProfile | undefined;
  let nearestDistanceKm = Infinity;

  for (const driver of drivers.values()) {
    if (!driver.isOnline || !driver.currentLocation) continue;
    const distanceKm = haversineDistanceKm(pickup, driver.currentLocation);
    if (distanceKm < nearestDistanceKm) {
      nearestDistanceKm = distanceKm;
      nearest = driver;
    }
  }

  return nearest;
}
