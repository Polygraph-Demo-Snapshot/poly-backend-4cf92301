import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import Fastify, { FastifyInstance } from 'fastify';
import appTitleRoutes from './app-title';

describe('App Title Route', () => {
  let app: FastifyInstance;

  beforeEach(async () => {
    app = Fastify();
    await app.register(appTitleRoutes);
    await app.ready();
  });

  afterEach(async () => {
    await app.close();
  });

  describe('GET /api/app-title', () => {
    it('should return the frontend webapp title as a JSON string', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/app-title',
      });

      expect(response.statusCode).toBe(200);
      expect(response.headers['content-type']).toContain('application/json');
      expect(response.body).toBe('"PolyShopping"');
      expect(JSON.parse(response.body)).toBe('PolyShopping');
    });
  });
});
