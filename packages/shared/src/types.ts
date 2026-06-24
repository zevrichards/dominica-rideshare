export type RideStatus =
  | "requested"
  | "matched"
  | "en_route"
  | "in_progress"
  | "completed"
  | "cancelled";

export type PaymentMethod = "cash" | "paypal" | "fygaro" | "republic_epay" | "stripe";

export interface GeoPoint {
  lat: number;
  lng: number;
}

export interface RideRequest {
  id: string;
  riderId: string;
  driverId?: string;
  pickup: GeoPoint;
  dropoff: GeoPoint;
  status: RideStatus;
  paymentMethod: PaymentMethod;
  fareEstimateXCD?: number;
  fareFinalXCD?: number;
  createdAt: string;
  updatedAt: string;
}

export interface DriverProfile {
  id: string;
  name: string;
  phone: string;
  vehicle: {
    make: string;
    model: string;
    plate: string;
  };
  isOnline: boolean;
  currentLocation?: GeoPoint;
  verified: boolean;
}

export interface RiderProfile {
  id: string;
  name: string;
  phone: string;
}

export interface VehicleTier {
  id: 'economy' | 'comfort' | 'xl';
  label: string;
  description: string;
  multiplier: number;
  capacity: number;
}

export interface DriverLocationUpdate {
  driverId: string;
  location: GeoPoint;
  isOnline: boolean;
}

