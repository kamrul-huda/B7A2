import { Router } from "express";
import { getMetricsController } from "./metrics.controller";
import {
  authenticate,
  requireMaintainer,
} from "../../middleware/auth.middleware";

const router = Router();

// GET /api/metrics — maintainer only
router.get("/", authenticate, requireMaintainer, getMetricsController);

export default router;
