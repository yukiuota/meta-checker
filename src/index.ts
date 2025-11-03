import express from "express";
import dotenv from "dotenv";
import { fetchMeta } from "./fetchMeta.js";
import type { AuthInfo } from "./types.js";

dotenv.config();

const app = express();
app.use(express.json());

app.post("/check", async (req, res) => {
  const { url, auth } = req.body as { url: string; auth?: AuthInfo };

  if (!url) {
    res.status(400).json({ error: "URL is required" });
    return;
  }

  try {
    const result = await fetchMeta(url, auth);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("✅ Meta Checker API running at http://localhost:3000");
});
