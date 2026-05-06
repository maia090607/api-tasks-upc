import { jest, describe, it, expect, beforeEach } from '@jest/globals';
import request from 'supertest';
import { createApp } from '../app';
import { supabase } from '../config/database';

const app = createApp();

// 1. Mock de Supabase: Definimos una estructura mínima funcional
jest.mock('../config/database', () => ({
  supabase: {
    from: jest.fn().mockReturnThis(),
    select: jest.fn().mockReturnThis(),
    eq: jest.fn().mockReturnThis(),
    order: jest.fn().mockReturnThis(),
    insert: jest.fn().mockReturnThis(),
    single: jest.fn(),
    auth: {
      getUser: jest.fn()
    }
  }
}));

describe('Tasks API Integration Tests', () => {
  const AUTH_TOKEN = 'Bearer valid-token';

  // Forzamos el tipo a 'any' para poder manipular los mocks sin errores de tipo 'never'
  const sMock = supabase as any;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /api/v1/tasks', () => {
    it('debe retornar 401 si no hay token', async () => {
      const res = await request(app).get('/api/v1/tasks');
      expect(res.status).toBe(401);
    });

    it('debe retornar 200 con token válido', async () => {
      // Configuramos las respuestas simuladas usando el casting a any
      sMock.auth.getUser.mockResolvedValue({
        data: { user: { id: 'user-123' } },
        error: null
      });

      sMock.order.mockResolvedValue({
        data: [{ id: '1', title: 'Test Task', priority: 'medium' }],
        error: null
      });

      const res = await request(app)
        .get('/api/v1/tasks')
        .set('Authorization', AUTH_TOKEN);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data)).toBe(true);
    });
  });

  describe('POST /api/v1/tasks', () => {
    it('debe retornar 400 si el body está vacío', async () => {
      sMock.auth.getUser.mockResolvedValue({
        data: { user: { id: 'user-123' } },
        error: null
      });

      const res = await request(app)
        .post('/api/v1/tasks')
        .set('Authorization', AUTH_TOKEN)
        .send({});

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });
});