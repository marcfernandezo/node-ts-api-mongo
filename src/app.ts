import express, { type Express, type Request, type Response } from 'express';
import incidentRouter from './routes/incident.route';

const app: Express = express();

app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.use('/api/v1/incidents', incidentRouter);

export default app;
