import pool from "../../db";
import { CountRow, MetricsResult } from "./metrics.interface";

const parseCount = (countString: string): number => parseInt(countString, 10);

export const getMetrics = async (): Promise<MetricsResult> => {
  const totalResult = await pool.query<CountRow>(
    "SELECT COUNT(*) as count FROM issues",
  );
  const statusResult = await pool.query<CountRow>(
    "SELECT status, COUNT(*) as count FROM issues GROUP BY status",
  );
  const typeResult = await pool.query<CountRow>(
    "SELECT type, COUNT(*) as count FROM issues GROUP BY type",
  );
  const usersResult = await pool.query<CountRow>(
    "SELECT COUNT(*) as count FROM users",
  );
  const roleResult = await pool.query<CountRow>(
    "SELECT role, COUNT(*) as count FROM users GROUP BY role",
  );
  const recentResult = await pool.query<CountRow>(
    "SELECT COUNT(*) as count FROM issues WHERE created_at >= NOW() - INTERVAL '7 days'",
  );

  const byStatus: Record<string, number> = {};
  statusResult.rows.forEach((row) => {
    if (row.status) {
      byStatus[row.status] = parseCount(row.count);
    }
  });

  const byType: Record<string, number> = {};
  typeResult.rows.forEach((row) => {
    if (row.type) {
      byType[row.type] = parseCount(row.count);
    }
  });

  const byRole: Record<string, number> = {};
  roleResult.rows.forEach((row) => {
    if (row.role) {
      byRole[row.role] = parseCount(row.count);
    }
  });

  return {
    issues: {
      total: parseCount(totalResult.rows[0].count),
      by_status: byStatus,
      by_type: byType,
      recent_7_days: parseCount(recentResult.rows[0].count),
    },
    users: {
      total: parseCount(usersResult.rows[0].count),
      by_role: byRole,
    },
  };
};
