import { Request, Response, NextFunction } from 'express';

export const loggerMiddleware = (
  req: Request, 
  res: Response, 
  next: NextFunction
): void => {
  const start = Date.now();
  const { method, url } = req; // 'url' suele incluir query params, 'path' no.

  res.on('finish', () => {
    const ms = Date.now() - start;
    const status = res.statusCode;

    // Códigos de colores ANSI
    const reset = '\x1b[0m';
    const color = status >= 500 ? '\x1b[31m'   // Rojo (Error de servidor)
                : status >= 400 ? '\x1b[33m'   // Amarillo (Error de cliente)
                : status >= 200 ? '\x1b[32m'   // Verde (Éxito)
                : reset;

    // Imprimimos con un formato limpio: METODO /ruta → STATUS (TIEMPO)
    console.log(`${color}${method}${reset} ${url} → ${color}${status}${reset} (${ms}ms)`);
  });

  next();
};