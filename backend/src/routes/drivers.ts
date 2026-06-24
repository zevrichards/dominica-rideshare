import { Router } from "express";
import type { DriverProfile } from "@dominica-rideshare/shared";

export const driversRouter = Router();

// In-memory placeholder store until Firestore/Realtime DB wiring is added.
export const drivers = new Map<string, DriverProfile>();

driversRouter.post("/:id/location", (req, res) => {
  const { id } = req.params;
  const { lat, lng, isOnline } = req.body;

  const existing = drivers.get(id);
  const updated: DriverProfile = {
    id,
    name: existing?.name ?? "Driver",
    phone: existing?.phone ?? "",
    vehicle: existing?.vehicle ?? { make: "", model: "", plate: "" },
    verified: existing?.verified ?? false,
    isOnline: isOnline ?? existing?.isOnline ?? false,
    currentLocation: { lat, lng },
  };
  drivers.set(id, updated);
  res.json(updated);
});

driversRouter.get("/online", (_req, res) => {
  res.json([...drivers.values()].filter((d) => d.isOnline));
});
