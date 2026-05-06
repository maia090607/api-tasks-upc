import { Request, Response, NextFunction, ErrorRequestHandler } from 'express';

// Clase de error personalizada para lógica de negocio (Punto 6)
export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
    public readonly isOperational = true
  ) {
    super(message);
    this.name = 'AppError';
    // Mantiene el stack trace correcto en TypeScript
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

// Handler global: El orden de los parámetros es vital para Express
export const errorHandler: ErrorRequestHandler = (
  err: any, // Usamos any aquí para capturar errores de Supabase/Zod sin conflictos de tipos
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  const isDev = process.env.NODE_ENV === 'development';

  // 1. Manejo de errores controlados (AppError)
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(isDev && { stack: err.stack })
    });
    return;
  }

  // 2. Manejo específico para errores de Supabase (PostgREST)
  if (err.code?.startsWith('PGRST') || err.message?.includes('PGRST')) {
    res.status(400).json({ 
      success: false, 
      message: 'Error en la operación de base de datos',
      ...(isDev && { details: err.details || err.message })
    });
    return;
  }

  // 3. Manejo de errores de autenticación de Supabase (Punto 3)
  if (err.status === 400 && err.message?.includes('invalid_credentials')) {
    res.status(401).json({ success: false, message: 'Credenciales inválidas' });
    return;
  }

  // 4. Error genérico 500 (Punto 5 - Seguridad)
  console.error('[UNHANDLED ERROR] ❌', err);
  res.status(500).json({
    success: false,
    message: 'Error interno del servidor',
    ...(isDev && { 
      error: err.message,
      stack: err.stack 
    })
  });
};