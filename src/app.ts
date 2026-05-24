import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import { StatusCodes } from "http-status-codes";

import usersRouter from "./modules/users/user.router";
import issuesRouter from "./modules/issues/issue.router";
import metricsRouter from "./modules/metrics/metrics.router";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "DevPulse API is running",
    version: "1.0.0",
  });
});

// API Routes
app.use("/api/auth", usersRouter);
app.use("/api/issues", issuesRouter);
app.use("/api/metrics", metricsRouter);

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(StatusCodes.NOT_FOUND).json({
    success: false,
    message: "Route not found",
  });
});

// Global error handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error("Unhandled error:", err);
  res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
    success: false,
    message: "Something went wrong",
  });
});

export default app;
