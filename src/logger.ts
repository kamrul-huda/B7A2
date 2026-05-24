import fs from "fs/promises";
import path from "path";

const logFilePath = path.resolve(process.cwd(), "logger.txt");

export const logToFile = async (message: string): Promise<void> => {
  const timestamp = new Date().toISOString();
  const entry = `[${timestamp}] ${message}\n`;
  await fs.appendFile(logFilePath, entry, "utf8");
};

export const logDbQuery = async (
  queryText: string,
  params?: unknown,
): Promise<void> => {
  const sanitizedParams = params === undefined ? "[]" : JSON.stringify(params);
  await logToFile(`DB QUERY: ${queryText.trim()} | params: ${sanitizedParams}`);
};
