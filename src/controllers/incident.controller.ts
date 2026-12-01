import type { NextFunction, Request, Response } from 'express';
import * as incidentService from '../services/incident.service.js';
import {
  parseCreateIncident,
  parseId,
} from '../validators/incident.validators.js';

export function getIncidents(
  _req: Request,
  res: Response,
  next: NextFunction
): void {
  try {
    const incidents = incidentService.listIncidents();
    res.status(200).json({ data: incidents });
  } catch (error) {
    next(error);
  }
}

export function getIncidentById(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): void {
  try {
    const id = parseId(req.params.id);
    const incident = incidentService.getIncident(id);
    res.status(200).json({ data: incident });
  } catch (error) {
    next(error);
  }
}

export function createIncident(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  try {
    const input = parseCreateIncident(req.body);
    const incident = incidentService.createIncident(input);
    res.status(201).json({ data: incident });
  } catch (error) {
    next(error);
  }
}
