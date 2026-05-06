import { Request, Response, NextFunction } from 'express';
import { AnyZodObject, ZodError } from 'zod';

/**
 * Middleware para validar el body de una petición usando esquemas de Zod.
 * Cumple con el Punto 4 de los requerimientos técnicos.
 */
export const validateBody = (schema: AnyZodObject) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      // Intenta parsear el body con el esquema proporcionado
      await schema.parseAsync(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        // Si hay errores de validación, retorna un 400 con los detalles
        res.status(400).json({
          success: false,
          message: 'Error de validación en los datos enviados',
          errors: error.flatten().fieldErrors,
        });
        return;
      }
      
      // Si es otro tipo de error, lo pasa al errorHandler global
      next(error);
    }
  };
};