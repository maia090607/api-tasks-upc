import type { Config } from 'jest';

const config: Config = {
  // Preset para que Jest entienda TypeScript 5 (Punto 2)
  preset: 'ts-jest',
  testEnvironment: 'node',
  
  // Carga las variables de entorno (.env) automáticamente en los tests
  setupFiles: ['dotenv/config'],
  
  // Define dónde buscar los archivos de prueba
  testMatch: ['**/__tests__/**/*.test.ts'],
  
  // Configuración de cobertura de código
  collectCoverage: true,
  collectCoverageFrom: [
    'src/**/*.ts', 
    '!src/server.ts', // Excluimos el punto de entrada real
    '!src/types/*.d.ts' // Excluimos definiciones de tipos
  ],
  coverageDirectory: 'coverage',
  coveragePathIgnorePatterns: ['/node_modules/'],

  // Mapeo de rutas si usas aliases (como @/services)
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1'
  },

  // Verbose ayuda a ver el detalle de cada test en la consola
  verbose: true,
  forceExit: true, // Útil para Express 5 si quedan conexiones abiertas
};

export default config;