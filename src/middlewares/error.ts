import { NextFunction, Request, Response } from 'express';

export class HttpError extends Error {
  status: number;
  details?: unknown;

  constructor(status: number, message: string, details?: unknown) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export function errorHandler(
  err: Error | HttpError,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  const status = (err as HttpError).status || 500;
  const payload: Record<string, unknown> = {
    error: err.message || 'Unexpected error'
  };

  if ((err as HttpError).details) {
    payload.details = (err as HttpError).details;
  }

  console.error(err);
  res.status(status).json(payload);
}
