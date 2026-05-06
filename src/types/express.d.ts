import { User } from '@supabase/supabase-js';

// Esto asegura que TypeScript trate el archivo como un módulo
export {}; 

declare global {
  namespace Express {
    // Extendemos la interfaz Request existente en el namespace de Express
    interface Request {
      /**
       * El usuario autenticado extraído del token JWT de Supabase.
       * Se llena en el authMiddleware.
       */
      user: User; // Lo dejamos como obligatorio si tus rutas están protegidas
    }
  }
}