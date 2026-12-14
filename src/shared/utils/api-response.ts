import type { Response } from "express";

interface ApiResponseOptions<T> {
  message: string;
  data?: T;
  statusCode?: number;
}

export function sendSuccess<T>(
  res: Response,
  options: ApiResponseOptions<T>,
) {
  const { message, data = null, statusCode = 200 } = options;

  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
}