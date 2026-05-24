import { Router } from "express";
import {
  changeIssueStatus,
  createIssue,
  deleteIssue,
  getIssueById,
  getIssues,
  updateIssue,
} from "./issue.controller";
import {
  authenticate,
  requireMaintainer,
} from "../../middleware/auth.middleware";
import {
  validateCreateIssue,
  validateStatusChange,
  validateUpdateIssue,
} from "./issue.validator";

const router = Router();

// All issue routes require authentication
router.use(authenticate);

// POST /api/issues — contributor and maintainer can create
router.post("/", validateCreateIssue, createIssue);

// GET /api/issues — contributor and maintainer can view
router.get("/", getIssues);

// GET /api/issues/:id — contributor and maintainer can view
router.get("/:id", getIssueById);

// PATCH /api/issues/:id — maintainer only
router.patch("/:id", requireMaintainer, validateUpdateIssue, updateIssue);

// PATCH /api/issues/:id/status — maintainer only
router.patch(
  "/:id/status",
  requireMaintainer,
  validateStatusChange,
  changeIssueStatus,
);

// DELETE /api/issues/:id — maintainer only
router.delete("/:id", requireMaintainer, deleteIssue);

export default router;
