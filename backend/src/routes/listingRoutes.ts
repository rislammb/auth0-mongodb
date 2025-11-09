import { Router } from "express";
import Listing from "../models/Listing";
import Host from "../models/Host";
import { authenticate } from "../middleware/auth";

const router = Router();

// GET /listings
router.get("/listings", async (req, res) => {
  const listings = await Listing.find().populate({
    path: "hostId",
    select: "rating",
    populate: { path: "userId", select: "name email" },
  });
  res.json(listings);
});

// POST /listings (protected)
router.post("/listings", authenticate, async (req: any, res) => {
  try {
    const { title, description } = req.body;
    const userId = req.user.id;

    if (!title || !description)
      return res
        .status(400)
        .json({ message: "title and description required" });

    let host = await Host.findOne({ userId });
    if (!host) {
      host = new Host({ userId });
      await host.save();
    }

    const listing = new Listing({ title, description, hostId: host._id });
    await listing.save();

    res.status(201).json(listing);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Create failed", error: err });
  }
});

// DELETE /listings/:id (protected)
router.delete("/listings/:id", authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Listing.findOneAndDelete({ _id: id });
    if (!deleted) return res.status(404).json({ message: "Listing not found" });
    res.json({ message: "Listing and related data deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Delete failed", error: err });
  }
});

export default router;
