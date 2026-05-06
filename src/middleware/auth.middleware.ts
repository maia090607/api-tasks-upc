import { Request, Response, NextFunction } from 'express';
import { supabase } from '../config/database';

export const authMiddleware = async (
  req: Request, 
  res: Response, 
  next: NextFunction
): Promise<void> => {
  const authHeader = req.headers.authorization;

  // 1. Verificar presencia del header Bearer (Punto 3)
  if (!authHeader?.startsWith('Bearer ')) {
    res.status(401).json({ 
      success: false, 
      message: 'No se proporcionó un token de autorización' 
    });
    return;
  }

  const token = authHeader.split(' ')[1]; // Forma más segura de extraer el token

  try {
    // 2. Validar token con Supabase (Punto 3)
    // getUser es más seguro que decode porque verifica que el usuario no haya sido revocado
    const { data: { user }, error } = await supabase.auth.getUser(token);

    if (error || !user) {
      res.status(401).json({ 
        success: false, 
        message: 'Token inválido, expirado o usuario no encontrado' 
      });
      return;
    }

    // 3. Inyectar usuario en el objeto Request (Punto 2)
    // Gracias a src/types/express.d.ts, esto no dará error de tipos
    req.user = user; 
    
    next(); 
  } catch (err) {
    // Manejo de errores inesperados para que la API no se cuelgue
    res.status(500).json({ success: false, message: 'Error interno en la autenticación' });
  }
};