import { Router, Request, Response } from 'express';
import { supabase } from '../config/database';
import { authLimiter } from '../middleware/rateLimiter';
import { z } from 'zod';
import { validateBody } from '../middleware/validate.middleware';

const authSchema = z.object({
  email:    z.string().email('Email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

export const authRouter = Router();

// Registro de usuarios
authRouter.post('/register', authLimiter, validateBody(authSchema),
  async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      
      const { data, error } = await supabase.auth.signUp({ email, password });
      
      if (error) {
        return res.status(error.status || 400).json({
          success: false,
          message: error.message
        });
      }

      res.status(201).json({
        success: true,
        message: 'Registro exitoso. Revisa tu email para confirmar.',
        data: { 
          id: data.user?.id, 
          email: data.user?.email 
        }
      });
    } catch (err: any) {
      res.status(500).json({
        success: false,
        message: 'Error inesperado en el servidor',
        error: err.message
      });
    }
  }
);

// Inicio de sesión
authRouter.post('/login', authLimiter, validateBody(authSchema),
  async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      
      if (error) {
        return res.status(error.status || 401).json({
          success: false,
          message: error.message
        });
      }

      res.json({
        success: true,
        data: {
          token: data.session?.access_token,
          refresh_token: data.session?.refresh_token,
          user: { id: data.user?.id, email: data.user?.email }
        }
      });
    } catch (err: any) {
      res.status(500).json({
        success: false,
        message: 'Error en el inicio de sesión',
        error: err.message
      });
    }
  }
);