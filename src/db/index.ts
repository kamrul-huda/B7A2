import { Pool } from "pg";
import config from "../config";
import { logDbQuery } from "../logger";

if (!config.databaseUrl) {
  throw new Error(
    "DATABASE_URL is not set. Create a .env file or set the DATABASE_URL environment variable.",
  );
}

const pool = new Pool({
  connectionString: config.databaseUrl,
});

const originalQuery = pool.query.bind(pool) as any;

pool.query = async (...args: any[]) => {
  const queryText = args[0];
  const params = args[1];
  if (typeof queryText === "string") {
    await logDbQuery(queryText, params);
  }
  return originalQuery.apply(null, args);
};

export const initDB = async (): Promise<void> => {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'contributor',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS issues (
        id SERIAL PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        type TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'open',
        reporter_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    console.log("Database initialized successfully");
  } catch (error) {
    console.error("Failed to initialize database:", error);
    throw error;
  } finally {
    client.release();
  }
};

export default pool;

// Allow running directly: ts-node src/db/index.ts
if (require.main === module) {
  initDB()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}
