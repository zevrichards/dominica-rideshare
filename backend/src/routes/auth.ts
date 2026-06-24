import { Router } from "express";

export const authRouter = Router();

// In-memory OTP store, placeholder until Firebase phone auth is wired up.
const otpCodes = new Map<string, string>();

authRouter.post("/otp/request", (req, res) => {
  const { phone } = req.body;
  if (!phone) return res.status(400).json({ error: "phone required" });

  const code = "123456"; // TODO: generate + send a real code via Firebase Auth / SMS provider
  otpCodes.set(phone, code);
  res.json({ status: "sent" });
});

authRouter.post("/otp/verify", (req, res) => {
  const { phone, code } = req.body;
  if (!phone || !code) return res.status(400).json({ error: "phone and code required" });

  const expected = otpCodes.get(phone);
  if (expected !== code) return res.status(401).json({ error: "invalid code" });

  otpCodes.delete(phone);
  res.json({ status: "verified", userId: `user-${phone}` });
});
