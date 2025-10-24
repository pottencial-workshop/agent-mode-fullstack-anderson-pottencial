import { Request, Response } from 'express';
import products from '../data/products';
import { Product, ApiResponse } from '../types/Product';

export const productsController = {
  // Listar todos os produtos
  getAllProducts: (_req: Request, res: Response): void => {
    const response: ApiResponse<Product[]> = {
      success: true,
      count: products.length,
      data: products
    };
    res.json(response);
  },

  // Buscar produto por ID
  getProductById: (req: Request, res: Response): void => {
    const { id } = req.params;
    const product = products.find(p => p.id === parseInt(id));

    if (!product) {
      const response: ApiResponse<null> = {
        success: false,
        message: `Produto com ID ${id} não encontrado`
      };
      res.status(404).json(response);
      return;
    }

    const response: ApiResponse<Product> = {
      success: true,
      data: product
    };
    res.json(response);
  },

  // Buscar produtos por nome
  searchProductsByName: (req: Request, res: Response): void => {
    const { name } = req.query;

    if (!name || typeof name !== 'string') {
      const response: ApiResponse<null> = {
        success: false,
        message: "Parâmetro 'name' é obrigatório para a busca"
      };
      res.status(400).json(response);
      return;
    }

    const searchTerm = name.toLowerCase();
    const foundProducts = products.filter(p => 
      p.name.toLowerCase().includes(searchTerm)
    );

    const response: ApiResponse<Product[]> = {
      success: true,
      count: foundProducts.length,
      searchTerm: name,
      data: foundProducts
    };
    res.json(response);
  }
};
