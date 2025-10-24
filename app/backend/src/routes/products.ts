import { Router } from 'express';
import { productsController } from '../controllers/productsController';

const router = Router();

// Rota de busca deve vir antes da rota de ID para evitar conflito
router.get('/search', productsController.searchProductsByName);
router.get('/', productsController.getAllProducts);
router.get('/:id', productsController.getProductById);

export default router;
