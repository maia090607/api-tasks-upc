import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import apiRouter from './routes/index'; // Importación corregida
import { errorHandler } from './middleware/error.middleware';
import { apiLimiter } from './middleware/rateLimiter';

export const createApp = () => {
  const app = express();

  // 1. Seguridad y Middlewares base (Punto 5)
  app.use(helmet());
  app.use(cors());
  app.use(express.json());
  app.use(apiLimiter);

  // 2. Rutas principales bajo el prefijo /api/v1
  app.use('/api/v1', apiRouter);

  // 3. Manejador de errores global (Punto 1)
  app.use(errorHandler);

  return app;
};