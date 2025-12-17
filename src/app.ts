import express from 'express';
import dotenv from 'dotenv';
import routes from './routes';
import { errorHandler } from './middlewares/error';

dotenv.config();

const app = express();

// JSON-only API surface.
app.use(express.json());
app.use('/api', routes);
app.use(errorHandler);

export default app;
