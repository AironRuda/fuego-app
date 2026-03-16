import "dotenv/config";
import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import router from "./router";

const app = express();

app.use(cors());
app.use(express.json({ limit: "16kb" }));

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", router);

// Catch oversized payloads — Express throws 413 by default, spec requires 400
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  if (err.type === "entity.too.large") {
    res.status(400).json({ message: "Payload too large. Maximum size is 16KB." });
    return;
  }
  res.status(500).json({ message: err.message || "Internal server error" });
});

export default app;
