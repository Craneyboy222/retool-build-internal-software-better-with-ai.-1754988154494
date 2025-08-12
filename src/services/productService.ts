import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { validationResult } from 'express-validator';
import { CustomError } from '../utils/CustomError';
import { logError } from '../utils/logger';
import { ProductValidator } from '../validators/ProductValidator';
import { authenticateUser, authorizeUser } from '../middleware/authMiddleware';

const prisma = new PrismaClient();

class ProductService {
  async createProduct(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await authenticateUser(req, res);
      await authorizeUser(req, res, 'admin');

      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        throw new CustomError('Validation Error', 422, errors.array());
      }

      const { name, description, price } = req.body;

      const product = await prisma.product.create({
        data: {
          name,
          description,
          price,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      });

      res.status(201).json({ product });
    } catch (error) {
      logError(error);
      next(new CustomError('Could not create product', 500, error));
    }
  }

  async getProduct(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await authenticateUser(req, res);
      const { id } = req.params;

      const product = await prisma.product.findUnique({
        where: { id: parseInt(id) },
      });

      if (!product) {
        throw new CustomError('Product not found', 404);
      }

      res.status(200).json({ product });
    } catch (error) {
      logError(error);
      next(new CustomError('Could not retrieve product', 500, error));
    }
  }

  async updateProduct(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await authenticateUser(req, res);
      await authorizeUser(req, res, 'admin');

      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        throw new CustomError('Validation Error', 422, errors.array());
      }

      const { id } = req.params;
      const { name, description, price } = req.body;

      const product = await prisma.product.update({
        where: { id: parseInt(id) },
        data: {
          name,
          description,
          price,
          updatedAt: new Date(),
        },
      });

      res.status(200).json({ product });
    } catch (error) {
      logError(error);
      next(new CustomError('Could not update product', 500, error));
    }
  }

  async deleteProduct(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await authenticateUser(req, res);
      await authorizeUser(req, res, 'admin');
      const { id } = req.params;

      await prisma.product.delete({
        where: { id: parseInt(id) },
      });

      res.status(204).send();
    } catch (error) {
      logError(error);
      next(new CustomError('Could not delete product', 500, error));
    }
  }
}

export const productService = new ProductService();
