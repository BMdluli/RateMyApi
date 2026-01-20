import { Request } from "express";
import { UnauthorizedError } from "../common/errors/http-errors";
import jwt from "jsonwebtoken";

export interface AuthPayload extends Request {
  userId: string;
}

export function AuthMiddleware(req: AuthPayload, _res: any, next: any) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    throw new UnauthorizedError("No token provided");
  }

  const token = authHeader && authHeader.split(" ")[1];

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET as string) as {
      userId: string;
    };
    req.userId = payload.userId;
    next();
  } catch (error) {
    throw new UnauthorizedError("Invalid or missing token");
  }
}
