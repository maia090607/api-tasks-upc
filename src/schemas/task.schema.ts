import { z } from 'zod';

// Esquema para la creación de tareas (Punto 4)
export const createTaskSchema = z.object({
  title: z.string().min(3, 'El título debe tener al menos 3 caracteres').max(100),
  description: z.string().optional(),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
  completed: z.boolean().default(false),
});

// Esquema para la actualización (hace que todos los campos sean opcionales)
export const updateTaskSchema = createTaskSchema.partial();

// Tipos inferidos para usar en los controladores (Punto 2)
export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;