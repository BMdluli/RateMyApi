import { Request, Response, NextFunction } from "express";
import { AppError } from "../common/errors/app.error";
import { ZodError } from "zod";

export function errorMiddleware(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  // Zod validation errors
  if (err instanceof ZodError) {
    return res.status(400).json({
      message: "Validation failed",
      errors: err.issues, // err.errors is deprecated, using err.issues instead
    });
  }

  // Known application errors
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      message: err.message,
    });
  }

  // Unknown errors
  console.error("Unhandled error:", err);

  res.status(500).json({
    message: "Internal server error",
  });
}
