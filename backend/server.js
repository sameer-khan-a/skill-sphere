import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import enrollmentRoutes from "./routes/enrollmentRoutes.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename =
fileURLToPath(import.meta.url);
const __dirname = 
path.dirname(__filename);

dotenv.config();
const app = express();
const allowedOrigins = [
  "http://localhost:5173",
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
  origin: allowedOrigins,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());
/*app.use("/uploads",
  express.static ("uploads"));*/
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);
app.use(
  "/api/uploads",
  express.static(path.join(__dirname,"uploads"))
);
//API Routes
app.get("/api/health", (_req, res) => res.json({ status: "ok", name: "SkillSphere API" }));
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/enrollments",enrollmentRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || "Server error" });
});

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => { console.log(`SkillSphere API running on port ${PORT}`);
  });
})
 
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  });
