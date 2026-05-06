import 'dotenv/config'; // Cargar .env PRIMERO para que esté disponible en toda la app
import { createApp } from './app';

const PORT = parseInt(process.env.PORT ?? '3000', 10);
const app  = createApp();

// Punto 1: Inicio del servidor Express 5.2.x
const server = app.listen(PORT, () => {
  console.log(`\n🚀 Server: http://localhost:${PORT}`);
  console.log(`🌍 Env:    ${process.env.NODE_ENV ?? 'development'}\n`);
});

// Graceful shutdown (Punto 7: Preparación para Railway/Docker)
const shutdown = (signal: string) => {
  console.log(`\n${signal} received. Shutting down gracefully...`);
  
  // Cerramos el servidor para dejar de aceptar nuevas peticiones
  server.close(() => {
    console.log('✓ Server closed');
    // Aquí podrías cerrar conexiones adicionales si fuera necesario
    process.exit(0);
  });

  // Si el cierre no ocurre en 10 segundos, forzamos la salida
  setTimeout(() => {
    console.error('Forcefully shutting down');
    process.exit(1);
  }, 10000);
};

app.get('/', (req, res) => {
  res.send('🚀 El servidor de TaskUPC está vivo y funcionando');
});

// Escucha de señales del sistema operativo
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT',  () => shutdown('SIGINT'));