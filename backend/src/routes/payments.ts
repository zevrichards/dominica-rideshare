import { Router } from "express";
import type { PaymentMethod } from "@dominica-rideshare/shared";

export const paymentsRouter = Router();

/**
 * Provider order reflects current market analysis confidence: cash needs no
 * integration, PayPal is the simplest online option to ship first, Fygaro is
 * confirmed only via CIBC, and Republic ePay / Stripe are unconfirmed/deferred.
 * See README.md "Payments" section before changing this list.
 */
const SUPPORTED_PROVIDERS: PaymentMethod[] = ["cash", "paypal"];

paymentsRouter.post("/charge", (req, res) => {
  const method: PaymentMethod = req.body.paymentMethod;
  if (!SUPPORTED_PROVIDERS.includes(method)) {
    return res.status(400).json({ error: `${method} not yet integrated` });
  }
  // TODO: dispatch to the actual provider (PayPal SDK, Fygaro API, etc.)
  res.json({ status: "stub", method });
});
