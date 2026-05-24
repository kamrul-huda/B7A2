import { Response } from "express";
import { StatusCodes } from "http-status-codes";
import { AuthRequest } from "../users/user.interface";
import { getMetrics } from "./metrics.service";

export const getMetricsController = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const metrics = await getMetrics();

    res.status(200).json({
      success: true,
      message: "Metrics retrieved successfully",
      data: metrics,
    });
  } catch (error) {
    console.error("Metrics error:", error);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Internal server error",
    });
  }
};
