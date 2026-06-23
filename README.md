# Dominica Rideshare

Ride-hailing platform for Dominica. React Native (Expo) rider + driver apps, Node/TS backend.

## Structure
```
apps/
  rider/      Rider mobile app (Expo)
  driver/     Driver mobile app (Expo)
packages/
  shared/     Shared types/constants used by both apps and backend
backend/      API + ride matching service
```

## Tech stack
- **Apps**: React Native via Expo, TypeScript
- **Backend**: Node.js/TypeScript, Firebase (Auth via phone OTP, Firestore/RTDB for live driver location, geohash-based matching)
- **Maps**: Google Maps Platform (Directions/Places/Distance Matrix) — verify Dominica road data coverage, especially rural areas
- **Payments**: pluggable provider interface — cash, PayPal first, Fygaro (CIBC) second, Republic ePay/Stripe pending confirmation
