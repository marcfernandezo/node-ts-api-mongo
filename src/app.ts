import express, { type Express, type Request, type Response } from 'express';
import incidentRouter from './routes/incident.routes.js';
import { errorHandler } from './middlewares/error.middleware.js';

const app: Express = express();

app.use(express.json());

app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api/v1/incidents', incidentRouter);

app.use(errorHandler);

export default app;
