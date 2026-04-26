import cors from "cors";
import { randomUUID } from "node:crypto";
import express from "express";
import type { CreateProfileInput, Profile } from "@profile/sdk";
import { openDb } from "./db.js";

const PORT = Number(process.env.PORT ?? 4000);

export function createApp(db = openDb()) {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/profiles", (_req, res) => {
    const rows = db
      .prepare(
        "SELECT id, username, display_name AS displayName, email, created_at AS createdAt FROM profiles ORDER BY created_at DESC",
      )
      .all() as Profile[];
    res.json(rows);
  });

  app.post("/profiles", (req, res) => {
    const body = req.body as Partial<CreateProfileInput>;
    if (!body.username || !body.displayName || !body.email) {
      res.status(400).json({ error: "username, displayName, email required" });
      return;
    }
    const profile: Profile = {
      id: randomUUID(),
      username: body.username,
      displayName: body.displayName,
      email: body.email,
      createdAt: new Date().toISOString(),
    };
    db.prepare(
      "INSERT INTO profiles (id, username, display_name, email, created_at) VALUES (?, ?, ?, ?, ?)",
    ).run(
      profile.id,
      profile.username,
      profile.displayName,
      profile.email,
      profile.createdAt,
    );
    res.status(201).json(profile);
  });

  return app;
}

const isMain = import.meta.url === `file://${process.argv[1]}`;
if (isMain) {
  const app = createApp();
  app.listen(PORT, () => {
    console.log(`profile-api listening on http://localhost:${PORT}`);
  });
}
