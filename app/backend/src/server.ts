import express, { Request, Response } from 'express';
import cors from 'cors';
import productsRoutes from './routes/products';

const app = express();
const PORT = process.env.PORT || 3000;

// Configurar CORS para todos os hosts (conforme instruções)
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Middleware para parsing de JSON
app.use(express.json());

// Rotas
app.use('/api/products', productsRoutes);

// Rota de health check
app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'OK', message: 'API de Produtos está funcionando!' });
});

// Rota raiz
app.get('/', (_req: Request, res: Response) => {
  res.json({
    message: 'Bem-vindo à API de Produtos',
    endpoints: {
      health: '/health',
      allProducts: '/api/products',
      productById: '/api/products/:id',
      searchByName: '/api/products/search?name=termo'
    }
  });
});

// Iniciar servidor apenas se este arquivo for executado diretamente
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
    console.log(`📍 Acesse: http://localhost:${PORT}`);
  });
}

export default app;
