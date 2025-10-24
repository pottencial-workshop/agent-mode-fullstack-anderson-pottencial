import { productsController } from '../controllers/productsController';
import { Request, Response } from 'express';
import products from '../data/products';

describe('Products Controller - Unit Tests', () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let jsonMock: jest.Mock;
  let statusMock: jest.Mock;

  beforeEach(() => {
    jsonMock = jest.fn();
    statusMock = jest.fn().mockReturnValue({ json: jsonMock });
    
    mockRequest = {};
    mockResponse = {
      json: jsonMock,
      status: statusMock
    };
  });

  describe('getAllProducts', () => {
    it('should return all products with success', () => {
      productsController.getAllProducts(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(jsonMock).toHaveBeenCalledWith({
        success: true,
        count: products.length,
        data: products
      });
    });

    it('should return 10 products', () => {
      productsController.getAllProducts(
        mockRequest as Request,
        mockResponse as Response
      );

      const callArg = jsonMock.mock.calls[0][0];
      expect(callArg.count).toBe(10);
      expect(callArg.data).toHaveLength(10);
    });
  });

  describe('getProductById', () => {
    it('should return a product when valid id is provided', () => {
      mockRequest.params = { id: '1' };

      productsController.getProductById(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(jsonMock).toHaveBeenCalledWith({
        success: true,
        data: {
          id: 1,
          name: 'Notebook Dell Inspiron',
          price: 3500.00
        }
      });
    });

    it('should return 404 when product is not found', () => {
      mockRequest.params = { id: '999' };

      productsController.getProductById(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(statusMock).toHaveBeenCalledWith(404);
      expect(jsonMock).toHaveBeenCalledWith({
        success: false,
        message: 'Produto com ID 999 não encontrado'
      });
    });

    it('should handle different valid ids', () => {
      mockRequest.params = { id: '5' };

      productsController.getProductById(
        mockRequest as Request,
        mockResponse as Response
      );

      const callArg = jsonMock.mock.calls[0][0];
      expect(callArg.success).toBe(true);
      expect(callArg.data.id).toBe(5);
      expect(callArg.data.name).toBe('Webcam Logitech C920');
    });
  });

  describe('searchProductsByName', () => {
    it('should return products matching the search term', () => {
      mockRequest.query = { name: 'logitech' };

      productsController.searchProductsByName(
        mockRequest as Request,
        mockResponse as Response
      );

      const callArg = jsonMock.mock.calls[0][0];
      expect(callArg.success).toBe(true);
      expect(callArg.count).toBe(2);
      expect(callArg.searchTerm).toBe('logitech');
      expect(callArg.data).toHaveLength(2);
    });

    it('should return 400 when name parameter is missing', () => {
      mockRequest.query = {};

      productsController.searchProductsByName(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(statusMock).toHaveBeenCalledWith(400);
      expect(jsonMock).toHaveBeenCalledWith({
        success: false,
        message: "Parâmetro 'name' é obrigatório para a busca"
      });
    });

    it('should handle case-insensitive search', () => {
      mockRequest.query = { name: 'SAMSUNG' };

      productsController.searchProductsByName(
        mockRequest as Request,
        mockResponse as Response
      );

      const callArg = jsonMock.mock.calls[0][0];
      expect(callArg.count).toBe(1);
      expect(callArg.data[0].name).toBe('SSD Samsung 1TB');
    });

    it('should return empty array for non-matching search', () => {
      mockRequest.query = { name: 'nonexistent' };

      productsController.searchProductsByName(
        mockRequest as Request,
        mockResponse as Response
      );

      const callArg = jsonMock.mock.calls[0][0];
      expect(callArg.success).toBe(true);
      expect(callArg.count).toBe(0);
      expect(callArg.data).toHaveLength(0);
    });

    it('should handle partial name matches', () => {
      mockRequest.query = { name: 'gamer' };

      productsController.searchProductsByName(
        mockRequest as Request,
        mockResponse as Response
      );

      const callArg = jsonMock.mock.calls[0][0];
      expect(callArg.count).toBe(2);
    });
  });
});
