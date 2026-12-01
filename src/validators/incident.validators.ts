import type { IIncident } from '../interfaces/incident.interfaces';

export const validateIncident = (incident: IIncident) => {
  if (!incident.title) {
    throw new Error('Title is required');
  }
  if (!incident.priority) {
    throw new Error('Priority is required');
  }
  if (!incident.resolved) {
    throw new Error('Resolved is required');
  }
  if (incident.priority !== 'low' && incident.priority !== 'high') {
    throw new Error('Priority must be either low or high');
  }
};
