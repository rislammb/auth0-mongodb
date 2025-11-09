import { Router } from "express";
import Host from "../models/Host";
import { authenticate } from "../middleware/auth";

const router = Router();

// GET /hosts
router.get("/hosts", async (req, res) => {
  const hosts = await Host.find().populate("listings");
  res.json(hosts);
});

// POST /hosts (protected)
router.post("/hosts", authenticate, async (req: any, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: "name required" });

    const host = await Host.create({ name });
    res.status(201).json(host);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Create host failed", error: err });
  }
});

export default router;
