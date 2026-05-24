import { Request } from "express";

export type UserRole = "contributor" | "maintainer";

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  created_at: Date;
  updated_at: Date;
}

export interface JwtPayload {
  userId: number;
  role: UserRole;
}

export interface AuthRequest extends Request {
  user?: JwtPayload;
}
