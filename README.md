# Dominica Rideshare

Ride-hailing platform for Dominica. React Native (Expo) rider + driver apps, Node/TS backend.

## Structure
```
apps/
  rider/      Rider mobile app (Expo) — login/OTP, request ride, track, rate, history
  driver/     Driver mobile app (Expo) — login/OTP, go online, accept/decline, trip, earnings
packages/
  shared/     Shared types, Uber-style theme tokens, fare calc, vehicle tiers
backend/      API — auth (OTP stub), driver location/online status, ride lifecycle + matching
```

## App flow (current state)

Both apps use React Navigation (native-stack) and a black/white/minimal Uber-style theme (`packages/shared/src/theme.ts`). All ride/driver data is currently driven by local React Context with mock timers — no live backend wiring yet, but the screens and state machines are structured so swapping in real network calls is a drop-in change.

**Rider app:** Login → OTP → Home ("Where to?" search) → Ride Options (Economy/Comfort/XL tiers, cash/PayPal) → Finding Driver → Tracking (driver card, live status) → Rating → back to Home. Profile and Ride History are reachable from Home.

**Driver app:** Login → OTP → Home (map + online/offline toggle) → incoming Ride Request (countdown, accept/decline) → Trip (to pickup → in progress → complete) → back to Home. Earnings and Profile are reachable from Home.

**Backend:** Express/TypeScript with in-memory stores (no database yet).
- `POST /auth/otp/request`, `POST /auth/otp/verify` — OTP stub (fixed code, no real SMS)
- `POST /drivers/:id/location`, `GET /drivers/online` — driver presence/location
- `POST /rides` — creates a ride and matches the nearest online driver via haversine distance (`backend/src/lib/matching.ts`)
- `PATCH /rides/:id/status` — update ride status
- `POST /payments/charge` — stub, only allows `cash`/`paypal` today (see `backend/src/routes/payments.ts`)

## Not yet built
- Real Firebase Auth (phone OTP), Firestore/RTDB live driver location, Google Maps integration (`MapPlaceholder` component stands in for `react-native-maps` until an API key is configured)
- Wiring the apps to actually call the backend (currently all mock local state)
- Fygaro/Republic ePay/Stripe payment integrations
- Admin dashboard

## Tech stack
- **Apps**: React Native via Expo, TypeScript, React Navigation
- **Backend**: Node.js/TypeScript/Express, intended to move to Firebase (Auth via phone OTP, Firestore/RTDB for live driver location)
- **Maps**: Google Maps Platform (Directions/Places/Distance Matrix) — verify Dominica road data coverage, especially rural areas
- **Payments**: pluggable provider interface — cash, PayPal first, Fygaro (CIBC) second, Republic ePay/Stripe pending confirmation
