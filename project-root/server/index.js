import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { users } from "@clerk/clerk-sdk-node";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.post("/api/save-wallet", async (req, res) => {
  try {
    const { userId, wallet } = req.body;
    if (!userId || !wallet) {
      return res.status(400).json({ error: "Missing userId or wallet" });
    }

    await users.updateUserMetadata(userId, {
      publicMetadata: { wallet },
    });

    res.json({ success: true, wallet });
  } catch (err) {
    console.error("❌ Error save-wallet:", err);
    res.status(500).json({ error: "Failed to save wallet" });
  }
});

const PORT = process.env.PORT || 8787;
app.listen(PORT, () =>
  console.log(`✅ Backend running at http://localhost:${PORT}`)
);
