import request from 'supertest';
import app from '../server';

describe('Products API - Integration Tests', () => {
  describe('GET /api/products', () => {
    it('should return all products', async () => {
      const response = await request(app).get('/api/products');
      
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.count).toBe(10);
      expect(response.body.data).toHaveLength(10);
      expect(response.body.data[0]).toHaveProperty('id');
      expect(response.body.data[0]).toHaveProperty('name');
      expect(response.body.data[0]).toHaveProperty('price');
    });

    it('should have CORS headers', async () => {
      const response = await request(app).get('/api/products');
      
      expect(response.headers['access-control-allow-origin']).toBe('*');
    });
  });

  describe('GET /api/products/:id', () => {
    it('should return a product by id', async () => {
      const response = await request(app).get('/api/products/1');
      
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toEqual({
        id: 1,
        name: 'Notebook Dell Inspiron',
        price: 3500.00
      });
    });

    it('should return 404 for non-existent product', async () => {
      const response = await request(app).get('/api/products/999');
      
      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('não encontrado');
    });

    it('should return product with id 5', async () => {
      const response = await request(app).get('/api/products/5');
      
      expect(response.status).toBe(200);
      expect(response.body.data.id).toBe(5);
      expect(response.body.data.name).toBe('Webcam Logitech C920');
    });
  });

  describe('GET /api/products/search', () => {
    it('should search products by name (case insensitive)', async () => {
      const response = await request(app).get('/api/products/search?name=logitech');
      
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.count).toBe(2);
      expect(response.body.searchTerm).toBe('logitech');
      expect(response.body.data).toHaveLength(2);
      
      const productNames = response.body.data.map((p: any) => p.name);
      expect(productNames).toContain('Mouse Logitech MX Master');
      expect(productNames).toContain('Webcam Logitech C920');
    });

    it('should return empty array for non-matching search', async () => {
      const response = await request(app).get('/api/products/search?name=xyzabc123');
      
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.count).toBe(0);
      expect(response.body.data).toHaveLength(0);
    });

    it('should return 400 if name parameter is missing', async () => {
      const response = await request(app).get('/api/products/search');
      
      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('obrigatório');
    });

    it('should search partial names', async () => {
      const response = await request(app).get('/api/products/search?name=gamer');
      
      expect(response.status).toBe(200);
      expect(response.body.count).toBe(2);
      
      const productNames = response.body.data.map((p: any) => p.name);
      expect(productNames).toContain('Cadeira Gamer DXRacer');
      expect(productNames).toContain('Mousepad Gamer Grande');
    });

    it('should handle uppercase search term', async () => {
      const response = await request(app).get('/api/products/search?name=SAMSUNG');
      
      expect(response.status).toBe(200);
      expect(response.body.count).toBe(1);
      expect(response.body.data[0].name).toBe('SSD Samsung 1TB');
    });
  });

  describe('GET /health', () => {
    it('should return health status', async () => {
      const response = await request(app).get('/health');
      
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('OK');
      expect(response.body.message).toContain('API de Produtos');
    });
  });

  describe('GET /', () => {
    it('should return welcome message with endpoints', async () => {
      const response = await request(app).get('/');
      
      expect(response.status).toBe(200);
      expect(response.body.message).toContain('Bem-vindo');
      expect(response.body.endpoints).toBeDefined();
      expect(response.body.endpoints.allProducts).toBe('/api/products');
    });
  });
});
