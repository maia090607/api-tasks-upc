import { rateLimit } from 'express-rate-limit';

// Limitador general para las rutas de tareas (Punto 5)
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100,                  // 100 solicitudes por ventana
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Demasiadas solicitudes, intenta en 15 minutos'
  }
});

// Limitador estricto para Login/Registro (Punto 3 y 5)
export const authLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hora
  max: 10,                   // 10 intentos por hora
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { 
    success: false, 
    message: 'Demasiados intentos de autenticación, cuenta bloqueada temporalmente' 
  }
});