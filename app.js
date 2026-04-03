import express from "express";
import morgan from "morgan";
import cors from "cors";
import "dotenv/config";
import { pool } from "./db.js";

import authRouter from "./routes/authRouter.js";

const { PORT } = process.env;

const app = express();

app.use(morgan("tiny"));
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRouter);
// app.use("/api/tasks", taskRoutes);
// app.use("/api/profiles", profileRoutes);

// app.get("/test", async (req, res) => {
//   const test = await pool.query("SELECT * FROM public.categories");
//   console.log("Database connection test successful:", test.rows);

//   res.json({ message: "Welcome to the API" });
// });

app.use((_, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  const { status = 500, message = "Server error" } = err;
  res.status(status).json({ message });
});

const startServer = async () => {
  try {
    await pool.connect();
    console.log("Connected to database");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to connect to the database", err);
    process.exit(1);
  }
};

startServer();
