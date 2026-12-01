import type { NextFunction, Request, Response } from 'express';
import { HttpError } from '../utils/http-error.js';

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof HttpError) {
    res.status(err.status).json({ error: err.message });
    return;
  }

  // express.json() lanza este error cuando el body no es JSON válido
  if (err instanceof SyntaxError) {
    res.status(400).json({ error: 'El body no es un JSON válido' });
    return;
  }

  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
}
