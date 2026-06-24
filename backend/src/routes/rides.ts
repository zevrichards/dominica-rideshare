import { Router } from "express";
import type { RideRequest } from "@dominica-rideshare/shared";
import { drivers } from "./drivers";
import { findNearestOnlineDriver } from "../lib/matching";

export const ridesRouter = Router();

// In-memory placeholder store until Firestore wiring is added.
const rides = new Map<string, RideRequest>();

ridesRouter.post("/", (req, res) => {
  const ride: RideRequest = {
    id: crypto.randomUUID(),
    riderId: req.body.riderId,
    pickup: req.body.pickup,
    dropoff: req.body.dropoff,
    status: "requested",
    paymentMethod: req.body.paymentMethod,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const matchedDriver = findNearestOnlineDriver(drivers, ride.pickup);
  if (matchedDriver) {
    ride.driverId = matchedDriver.id;
    ride.status = "matched";
  }

  rides.set(ride.id, ride);
  res.status(201).json(ride);
});

ridesRouter.get("/:id", (req, res) => {
  const ride = rides.get(req.params.id);
  if (!ride) return res.status(404).json({ error: "not found" });
  res.json(ride);
});

ridesRouter.patch("/:id/status", (req, res) => {
  const ride = rides.get(req.params.id);
  if (!ride) return res.status(404).json({ error: "not found" });

  ride.status = req.body.status;
  ride.updatedAt = new Date().toISOString();
  res.json(ride);
});
