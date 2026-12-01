import type {
  CreateIncidentInput,
  IIncident,
} from '../interfaces/incident.interface.js';
import {
  create,
  findAll,
  findById,
  findByTitle,
} from '../repositories/incident.repository.js';
import { HttpError } from '../utils/http-error.js';

export function listIncidents(): IIncident[] {
  return findAll();
}

export function getIncident(id: number): IIncident {
  const incident = findById(id);
  if (!incident) {
    throw new HttpError(404, `No existe ninguna incidencia con id ${id}`);
  }
  return incident;
}

export function createIncident(input: CreateIncidentInput): IIncident {
  if (findByTitle(input.title)) {
    throw new HttpError(409, 'Ya existe una incidencia con ese título');
  }
  return create(input);
}
