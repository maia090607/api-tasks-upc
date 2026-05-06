import { Router } from 'express';
import { createTaskSchema, updateTaskSchema } from '../schemas/task.schema'; // Nombres corregidos
import { validateBody } from '../middleware/validate.middleware';
import * as taskController from '../controllers/task.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

// Todas las rutas de tareas requieren autenticación (Punto 3)
router.use(authMiddleware);

router.get('/', taskController.getAllTasks);
router.post('/', validateBody(createTaskSchema), taskController.createTask);
router.patch('/:id', validateBody(updateTaskSchema), taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

export const taskRouter = router;