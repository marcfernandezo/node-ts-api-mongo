import type { Request, Response } from 'express';
import type { IIncident } from '../interfaces/incident.interfaces';
import * as incidentService from '../services/incident.service';

export function getIncidents(_req: Request, res: Response): void {
  const incidents = incidentService.listIncidents();
  res.status(200).json({ data: incidents });
}

export function getIncidentById(req: Request, res: Response): void {
  const id = Number(req.params.id);
  const incident = incidentService.getIncident(id);

  if (!incident) {
    res.status(404).json({ message: 'Incident not found' });
    return;
  }

  res.status(200).json({ data: incident });
}

export function createIncident(req: Request, res: Response): void {
  const { title, priority, resolved } = req.body as Omit<IIncident, 'id'>;
  const incident = incidentService.createIncident({
    title,
    priority,
    resolved,
  });
  res.status(201).json({ data: incident });
}
