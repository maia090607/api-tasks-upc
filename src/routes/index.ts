import { Router } from 'express';
import { authRouter } from './auth.routes';
import { taskRouter } from './task.routes';

const router = Router();

// Prefijo para todas las rutas de autenticación
router.use('/auth', authRouter);

// Prefijo para todas las rutas de tareas
router.use('/tasks', taskRouter);

// Endpoint de salud para el Dockerfile (Punto 7)
router.get('/health', (_req, res) => {
  res.status(200).json({ success: true, message: 'Server is healthy' });
});

export default router; // Esta exportación elimina el error de "no es un módulo"