// backend/models/Progress.js
import mongoose from "mongoose";

const progressSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  date: { type: Date, default: Date.now },
  meditationMinutes: { type: Number, default: 0 },
  mood: { type: String, enum: ["happy", "calm", "stressed", "anxious"], default: "calm" },
});

export default mongoose.model("Progress", progressSchema);
