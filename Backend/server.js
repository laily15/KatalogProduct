import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import publicRoutes from "./routes/public.js";
import adminRoutes from "./routes/admin.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Coba test koneksi ke database
import pool from "./db.js";
pool.query("SELECT NOW()", (err, res) => {
  if (err) {
    console.error("❌ Database connection test failed:", err);
  } else {
    console.log("✅ Database connection test successful");
  }
});

app.get("/", (req, res) => {
  res.send("Smart Packaging Backend API running...");
});

app.use("/api", publicRoutes);
app.use("/api/admin", adminRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));