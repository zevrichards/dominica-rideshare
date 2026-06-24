import cors from "cors";
import express from "express";
import { authRouter } from "./routes/auth";
import { driversRouter } from "./routes/drivers";
import { ridesRouter } from "./routes/rides";
import { paymentsRouter } from "./routes/payments";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));
app.use("/auth", authRouter);
app.use("/drivers", driversRouter);
app.use("/rides", ridesRouter);
app.use("/payments", paymentsRouter);

const PORT = process.env.PORT ?? 4000;
app.listen(PORT, () => console.log(`Backend listening on port ${PORT}`));
