import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";

export const validateCreateIssue = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { title, description, type } = req.body;
  const errors: string[] = [];

  if (!title || typeof title !== "string" || title.trim().length === 0) {
    errors.push("Title is required");
  } else if (title.trim().length > 150) {
    errors.push("Title must not exceed 150 characters");
  }

  if (
    !description ||
    typeof description !== "string" ||
    description.trim().length === 0
  ) {
    errors.push("Description is required");
  } else if (description.trim().length < 20) {
    errors.push("Description must be at least 20 characters");
  }

  if (!type || !["bug", "feature_request"].includes(type)) {
    errors.push("Type must be 'bug' or 'feature_request'");
  }

  if (errors.length > 0) {
    res.status(StatusCodes.BAD_REQUEST).json({ success: false, errors });
    return;
  }

  next();
};

export const validateUpdateIssue = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { title, description, type } = req.body;
  const errors: string[] = [];

  if (title !== undefined) {
    if (typeof title !== "string" || title.trim().length === 0) {
      errors.push("Title must be a non-empty string");
    } else if (title.trim().length > 150) {
      errors.push("Title must not exceed 150 characters");
    }
  }

  if (description !== undefined) {
    if (typeof description !== "string" || description.trim().length === 0) {
      errors.push("Description must be a non-empty string");
    } else if (description.trim().length < 20) {
      errors.push("Description must be at least 20 characters");
    }
  }

  if (type !== undefined && !["bug", "feature_request"].includes(type)) {
    errors.push("Type must be 'bug' or 'feature_request'");
  }

  if (errors.length > 0) {
    res.status(StatusCodes.BAD_REQUEST).json({ success: false, errors });
    return;
  }

  next();
};

export const validateStatusChange = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { status } = req.body;

  if (!status || !["open", "in_progress", "resolved"].includes(status)) {
    res.status(StatusCodes.BAD_REQUEST).json({
      success: false,
      errors: ["Status must be 'open', 'in_progress', or 'resolved'"],
    });
    return;
  }

  next();
};
