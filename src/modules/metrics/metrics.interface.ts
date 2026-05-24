export interface MetricsResult {
  issues: {
    total: number;
    by_status: Record<string, number>;
    by_type: Record<string, number>;
    recent_7_days: number;
  };
  users: {
    total: number;
    by_role: Record<string, number>;
  };
}

export interface CountRow {
  count: string;
  status?: string;
  type?: string;
  role?: string;
}
