import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  userId?: string;
}

export function requireAuth(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  const token = req.cookies?.token;
  if (!token) return res.status(401).json({ error: "Not authenticated" });
  try {
    const secret = process.env.JWT_SECRET;
    if (!secret) throw new Error("JWT_SECRET is not configured");
    const payload = jwt.verify(token, secret) as {
      userId: string;
    };
    req.userId = payload.userId;
    next();
  } catch (error) {
    if (error instanceof Error && error.message === "JWT_SECRET is not configured") {
      return next(error);
    }
    return res.status(401).json({ error: "Invalid token" });
  }
}
