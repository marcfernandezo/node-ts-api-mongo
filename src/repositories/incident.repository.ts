import type { IIncident } from '../interfaces/incident.interfaces';

const incidents: IIncident[] = [
  {
    id: 1,
    title: 'Proyector sin señal',
    priority: 'high',
    resolved: false,
  },
  {
    id: 2,
    title: 'Ratón sustituido',
    priority: 'low',
    resolved: true,
  },
];

let nextId = 3;

export function findAll(): IIncident[] {
  return incidents;
}

export function findById(id: number): IIncident | undefined {
  return incidents.find((incident) => incident.id === id);
}

export function create(input: Omit<IIncident, 'id'>): IIncident {
  const incident: IIncident = { id: nextId, ...input };
  nextId += 1;
  incidents.push(incident);
  return incident;
}
