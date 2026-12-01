import type {
  CreateIncidentInput,
  Priority,
} from '../interfaces/incident.interface.js';
import { HttpError } from '../utils/http-error.js';

function isPriority(value: unknown): value is Priority {
  return value === 'low' || value === 'high';
}

export function parseId(value: string): number {
  // Solo dígitos y sin ceros delante: descarta "abc", "1.5", "-1", "0"...
  if (!/^[1-9]\d*$/.test(value)) {
    throw new HttpError(400, 'El id debe ser un entero positivo');
  }
  return Number(value);
}

export function parseCreateIncident(body: unknown): CreateIncidentInput {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    throw new HttpError(400, 'El body debe ser un objeto JSON');
  }

  const { title, priority } = body as Record<string, unknown>;

  if (typeof title !== 'string' || title.trim() === '') {
    throw new HttpError(400, 'El título es obligatorio y no puede estar vacío');
  }

  if (!isPriority(priority)) {
    throw new HttpError(400, 'La prioridad debe ser low o high');
  }

  // Solo se copian title y priority, el resto de campos se ignoran
  return { title: title.trim(), priority };
}
