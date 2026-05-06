import { Request, Response, NextFunction } from 'express';
import * as authService from '../services/auth.service';

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;
    
    // Llamamos al servicio
    const result = await authService.registerUser(email, password);

    res.status(201).json({
      success: true,
      message: 'Usuario registrado. Revisa tu correo para confirmar (si está activo)',
      data: result.user
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};