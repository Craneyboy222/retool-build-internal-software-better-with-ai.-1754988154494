import { Request, Response } from 'express';
import { CategoryService } from '../services/categoryService';
import { validationResult } from 'express-validator';
import { ErrorHandler } from '../utils/errorHandler';
import { Logger } from '../utils/logger';

export class CategoryController {
  private categoryService: CategoryService;

  constructor() {
    this.categoryService = new CategoryService();
  }

  public async getAllCategories(req: Request, res: Response): Promise<void> {
    try {
      const categories = await this.categoryService.getAllCategories();
      res.status(200).json(categories);
    } catch (error) {
      Logger.error('Error fetching categories', error);
      ErrorHandler.handleError(res, error);
    }
  }

  public async createCategory(req: Request, res: Response): Promise<void> {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const category = await this.categoryService.createCategory(req.body);
      res.status(201).json(category);
    } catch (error) {
      Logger.error('Error creating category', error);
      ErrorHandler.handleError(res, error);
    }
  }

  public async getCategoryById(req: Request, res: Response): Promise<void> {
    try {
      const category = await this.categoryService.getCategoryById(req.params.id);
      if (!category) {
        return res.status(404).json({ message: 'Category not found' });
      }
      res.status(200).json(category);
    } catch (error) {
      Logger.error('Error fetching category by ID', error);
      ErrorHandler.handleError(res, error);
    }
  }

  public async updateCategory(req: Request, res: Response): Promise<void> {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const category = await this.categoryService.updateCategory(req.params.id, req.body);
      res.status(200).json(category);
    } catch (error) {
      Logger.error('Error updating category', error);
      ErrorHandler.handleError(res, error);
    }
  }

  public async deleteCategory(req: Request, res: Response): Promise<void> {
    try {
      await this.categoryService.deleteCategory(req.params.id);
      res.status(204).send();
    } catch (error) {
      Logger.error('Error deleting category', error);
      ErrorHandler.handleError(res, error);
    }
  }
}
