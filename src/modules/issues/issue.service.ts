import pool from "../../db";
import { Issue, IssueReporter } from "./issue.interface";

export const createIssue = async (
  title: string,
  description: string,
  type: string,
  reporterId: number,
): Promise<Issue> => {
  const result = await pool.query<Issue>(
    `INSERT INTO issues (title, description, type, reporter_id)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [title, description, type, reporterId],
  );
  return result.rows[0];
};

export const getIssues = async (): Promise<Issue[]> => {
  const result = await pool.query<Issue>(
    "SELECT * FROM issues ORDER BY created_at DESC",
  );
  return result.rows;
};

export const getIssueById = async (id: string): Promise<Issue | null> => {
  const result = await pool.query<Issue>("SELECT * FROM issues WHERE id = $1", [
    id,
  ]);
  return result.rows[0] || null;
};

export const updateIssue = async (
  id: string,
  title: string,
  description: string,
  type: string,
): Promise<Issue> => {
  const result = await pool.query<Issue>(
    `UPDATE issues
     SET title = $1, description = $2, type = $3, updated_at = NOW()
     WHERE id = $4
     RETURNING *`,
    [title, description, type, id],
  );
  return result.rows[0];
};

export const changeIssueStatus = async (
  id: string,
  status: string,
): Promise<Issue> => {
  const result = await pool.query<Issue>(
    `UPDATE issues
     SET status = $1, updated_at = NOW()
     WHERE id = $2
     RETURNING *`,
    [status, id],
  );
  return result.rows[0];
};

export const deleteIssue = async (id: string): Promise<void> => {
  await pool.query("DELETE FROM issues WHERE id = $1", [id]);
};

export const findUsersByIds = async (
  reporterIds: number[],
): Promise<IssueReporter[]> => {
  const result = await pool.query<IssueReporter>(
    `SELECT id, name, email, role FROM users WHERE id = ANY($1::int[])`,
    [reporterIds],
  );
  return result.rows;
};

export const findUserById = async (
  reporterId: number,
): Promise<IssueReporter | null> => {
  const result = await pool.query<IssueReporter>(
    `SELECT id, name, email, role FROM users WHERE id = $1`,
    [reporterId],
  );
  return result.rows[0] || null;
};
