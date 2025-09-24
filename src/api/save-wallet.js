// API endpoint untuk menyimpan wallet ke Clerk (publicMetadata)
// Kalau di Vercel/Netlify, simpan file ini di folder `/api`

import { Clerk } from "@clerk/clerk-sdk-node";

const clerk = new Clerk({ secretKey: process.env.CLERK_SECRET_KEY });

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { userId, wallet } = req.body;

    if (!userId || !wallet) {
      return res.status(400).json({ error: "userId dan wallet wajib" });
    }

    const updatedUser = await clerk.users.updateUser(userId, {
      public_metadata: { wallet },
    });

    res.json({ success: true, wallet: updatedUser.public_metadata.wallet });
  } catch (err) {
    console.error("Gagal update Clerk:", err);
    res.status(500).json({ error: err.message });
  }
}
