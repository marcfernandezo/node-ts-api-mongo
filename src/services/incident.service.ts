import type { IIncident } from '../interfaces/incident.interfaces';
import { create, findAll, findById } from '../repositories/incident.repository';

export function listIncidents(): IIncident[] {
  return findAll();
}

export function getIncident(id: number): IIncident | undefined {
  return findById(id);
}

export function createIncident(input: Omit<IIncident, 'id'>): IIncident {
  return create(input);
}
