import express from "express";
import Journal from "../models/Journal.js";

const router = express.Router();

// ✅ Add new journal entry
router.post("/", async (req, res) => {
  try {
    const newEntry = new Journal(req.body);
    const saved = await newEntry.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get all journal entries
router.get("/", async (req, res) => {
  try {
    const entries = await Journal.find().sort({ createdAt: -1 });
    res.json(entries);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
