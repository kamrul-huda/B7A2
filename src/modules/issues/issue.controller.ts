import { Response } from "express";
import { StatusCodes } from "http-status-codes";
import { AuthRequest } from "../users/user.interface";
import {
  changeIssueStatus as changeIssueStatusService,
  createIssue as createIssueService,
  deleteIssue as deleteIssueService,
  findUserById,
  findUsersByIds,
  getIssueById as getIssueByIdService,
  getIssues as getIssuesService,
  updateIssue as updateIssueService,
} from "./issue.service";

export const createIssue = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  const { title, description, type } = req.body;
  const reporterId = req.user!.userId;

  try {
    const issue = await createIssueService(
      title.trim(),
      description.trim(),
      type,
      reporterId,
    );

    const reporter = await findUserById(issue.reporter_id);

    res.status(StatusCodes.CREATED).json({
      success: true,
      message: "Issue created successfully",
      data: {
        ...issue,
        reporter: reporter || null,
      },
    });
  } catch (error) {
    console.error("Create issue error:", error);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getIssues = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const issues = await getIssuesService();
    const reporterIds = issues.map((issue) => issue.reporter_id);
    const reporters = await findUsersByIds(reporterIds);
    const reporterMap = new Map<number, (typeof reporters)[number]>();
    reporters.forEach((reporter) => reporterMap.set(reporter.id, reporter));

    const issuesWithReporters = issues.map((issue) => ({
      ...issue,
      reporter: reporterMap.get(issue.reporter_id) || null,
    }));

    res.status(200).json({
      success: true,
      message: "Issues retrieved successfully",
      data: issuesWithReporters,
    });
  } catch (error) {
    console.error("Get issues error:", error);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getIssueById = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  const { id } = req.params;

  try {
    const issue = await getIssueByIdService(id);

    if (!issue) {
      res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: "Issue not found",
      });
      return;
    }

    const reporter = await findUserById(issue.reporter_id);

    res.status(200).json({
      success: true,
      message: "Issue retrieved successfully",
      data: {
        ...issue,
        reporter: reporter || null,
      },
    });
  } catch (error) {
    console.error("Get issue error:", error);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const updateIssue = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  const { id } = req.params;
  const { title, description, type } = req.body;

  try {
    const existing = await getIssueByIdService(id);

    if (!existing) {
      res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: "Issue not found",
      });
      return;
    }

    const updatedTitle = title !== undefined ? title.trim() : existing.title;
    const updatedDescription =
      description !== undefined ? description.trim() : existing.description;
    const updatedType = type !== undefined ? type : existing.type;

    const issue = await updateIssueService(
      id,
      updatedTitle,
      updatedDescription,
      updatedType,
    );

    const reporter = await findUserById(issue.reporter_id);

    res.status(200).json({
      success: true,
      message: "Issue updated successfully",
      data: {
        ...issue,
        reporter: reporter || null,
      },
    });
  } catch (error) {
    console.error("Update issue error:", error);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const changeIssueStatus = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const existing = await getIssueByIdService(id);

    if (!existing) {
      res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: "Issue not found",
      });
      return;
    }

    const issue = await changeIssueStatusService(id, status);
    const reporter = await findUserById(issue.reporter_id);

    res.status(200).json({
      success: true,
      message: "Issue status updated successfully",
      data: {
        ...issue,
        reporter: reporter || null,
      },
    });
  } catch (error) {
    console.error("Change status error:", error);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const deleteIssue = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  const { id } = req.params;

  try {
    const existing = await getIssueByIdService(id);

    if (!existing) {
      res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: "Issue not found",
      });
      return;
    }

    await deleteIssueService(id);

    res.status(200).json({
      success: true,
      message: "Issue deleted successfully",
    });
  } catch (error) {
    console.error("Delete issue error:", error);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Internal server error",
    });
  }
};
