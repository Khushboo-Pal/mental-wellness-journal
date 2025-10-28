
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import authRoutes from "./routes/auth.js";
import communityRoutes from "./routes/community.js";
import progressRoutes from "./routes/progress.js";
import journalRoutes from "./routes/journal.js";



dotenv.config();

const app = express();


app.use(
  cors({
    origin: "http://localhost:5173", // your frontend URL
    credentials: true,
  })
);


// Middleware
app.use(express.json());
app.get("/api/test", (req, res) => {
  res.json({ message: "Backend connected successfully!" });
});

//app.use(cors());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/community", communityRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/journal", journalRoutes);

// Connect MongoDB
const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => console.error(err));
