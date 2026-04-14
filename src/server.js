import "dotenv/config";
import express from "express";
import movieRoutes from "./routes/movieRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import { connectDB, disconnectDB } from "./config/db.js";

const app = express();
const PORT = Number(process.env.PORT) || 5055;

app.use(express.json());

app.use("/movies", movieRoutes);
app.use("/auth", authRoutes);

app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
});

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = statusCode === 500 ? "Internal server error" : err.message;
  if (statusCode === 500) {
    console.error(err);
  }
  res.status(statusCode).json({ message });
});

const shutdown = async (server, signal, exitCode) => {
  console.log(`${signal} received, shutting down`);
  server.close(async () => {
    await disconnectDB();
    process.exit(exitCode);
  });
};

const startServer = async () => {
  try {
    await connectDB();
    const server = app.listen(PORT, () => {
      console.log(`server running on PORT ${PORT}`);
    });

    process.on("SIGTERM", () => shutdown(server, "SIGTERM", 0));
    process.on("SIGINT", () => shutdown(server, "SIGINT", 0));
    process.on("unhandledRejection", (err) => {
      console.error("Unhandled Rejection:", err);
      shutdown(server, "unhandledRejection", 1);
    });
    process.on("uncaughtException", (err) => {
      console.error("Uncaught Exception:", err);
      shutdown(server, "uncaughtException", 1);
    });
  } catch (error) {
    console.error("Startup error:", error);
    await disconnectDB();
    process.exit(1);
  }
};

startServer();

