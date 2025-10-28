import mongoose from "mongoose";

const journalSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  mood: {
    type: String,
    default: "😊",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Journal", journalSchema);
