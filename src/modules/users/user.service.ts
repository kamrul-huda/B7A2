import pool from "../../db";
import { User } from "./user.interface";

export const findUserByEmail = async (email: string): Promise<User | null> => {
  const result = await pool.query<User>(
    "SELECT * FROM users WHERE email = $1",
    [email],
  );
  return result.rows[0] || null;
};

export const createUser = async (
  name: string,
  email: string,
  password: string,
  role: string,
): Promise<User> => {
  const result = await pool.query<User>(
    `INSERT INTO users (name, email, password, role)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, email, password, role, created_at, updated_at`,
    [name, email, password, role],
  );
  return result.rows[0];
};

export const getUserById = async (id: number): Promise<User | null> => {
  const result = await pool.query<User>(
    "SELECT id, name, email, role, password, created_at, updated_at FROM users WHERE id = $1",
    [id],
  );
  return result.rows[0] || null;
};
