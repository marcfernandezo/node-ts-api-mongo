import { Router } from 'express';
import {
  createIncident,
  getIncidentById,
  getIncidents,
} from '../controllers/incident.controller.js';

const router = Router();

router.get('/', getIncidents);
router.get('/:id', getIncidentById);
router.post('/', createIncident);

export default router;
