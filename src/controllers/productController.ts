import { Request, Response } from 'express';
import { ProductService } from '../services/productService';
import { validationResult } from 'express-validator';
import { ErrorHandler } from '../utils/errorHandler';
import { Logger } from '../utils/logger';

export class ProductController {
  private productService: ProductService;

  constructor() {
    this.productService = new ProductService();
  }

  public async getAllProducts(req: Request, res: Response): Promise<void> {
    try {
      const products = await this.productService.getAllProducts();
      res.status(200).json(products);
    } catch (error) {
      Logger.error('Error fetching products', error);
      ErrorHandler.handleError(res, error);
    }
  }

  public async createProduct(req: Request, res: Response): Promise<void> {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const product = await this.productService.createProduct(req.body);
      res.status(201).json(product);
    } catch (error) {
      Logger.error('Error creating product', error);
      ErrorHandler.handleError(res, error);
    }
  }

  public async getProductById(req: Request, res: Response): Promise<void> {
    try {
      const product = await this.productService.getProductById(req.params.id);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.status(200).json(product);
    } catch (error) {
      Logger.error('Error fetching product by ID', error);
      ErrorHandler.handleError(res, error);
    }
  }

  public async updateProduct(req: Request, res: Response): Promise<void> {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const product = await this.productService.updateProduct(req.params.id, req.body);
      res.status(200).json(product);
    } catch (error) {
      Logger.error('Error updating product', error);
      ErrorHandler.handleError(res, error);
    }
  }

  public async deleteProduct(req: Request, res: Response): Promise<void> {
    try {
      await this.productService.deleteProduct(req.params.id);
      res.status(204).send();
    } catch (error) {
      Logger.error('Error deleting product', error);
      ErrorHandler.handleError(res, error);
    }
  }
}
