import "dotenv/config";
import express from "express";
import morgan from "morgan";
import cors from "cors";
import { connectDB } from "./db";
import tasksRouter from "./routes/tasks";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => res.json({ ok: true, service: "backend" }));
app.use("/api/tasks", tasksRouter);

// Start
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`[backend] escuchando en http://0.0.0.0:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("[backend] Error de conexión DB:", err);
    process.exit(1);
  });
