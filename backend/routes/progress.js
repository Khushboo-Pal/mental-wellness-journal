// backend/routes/progress.js
import express from "express";
import Progress from "../models/Progress.js";
import jwt from "jsonwebtoken";

const router = express.Router();

// Middleware: verify token
const authMiddleware = (req, res, next) => {
  const token = req.headers["authorization"];
  if (!token) return res.status(401).json({ error: "No token provided" });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: "Invalid token" });
    req.user = user;
    next();
  });
};

// Log a meditation session
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { meditationMinutes, mood } = req.body;
    const newProgress = new Progress({
      user: req.user.id,
      meditationMinutes,
      mood,
    });
    await newProgress.save();
    res.json(newProgress);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all progress entries for logged-in user
router.get("/", authMiddleware, async (req, res) => {
  try {
    const progress = await Progress.find({ user: req.user.id }).sort({ date: -1 });
    res.json(progress);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get summary stats (total minutes, streak, avg mood)
router.get("/summary", authMiddleware, async (req, res) => {
  try {
    const sessions = await Progress.find({ user: req.user.id });

    const totalMinutes = sessions.reduce((acc, s) => acc + s.meditationMinutes, 0);
    const totalSessions = sessions.length;

    // Simple streak (sessions on consecutive days)
    let streak = 0;
    let lastDate = null;
    sessions.forEach((s) => {
      const day = new Date(s.date).toDateString();
      if (!lastDate) {
        streak = 1;
        lastDate = day;
      } else if (
        new Date(lastDate).getTime() - new Date(day).getTime() <= 24 * 60 * 60 * 1000
      ) {
        streak++;
        lastDate = day;
      }
    });

    res.json({ totalMinutes, totalSessions, streak });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
