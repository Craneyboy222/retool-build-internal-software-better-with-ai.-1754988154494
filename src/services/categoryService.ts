import { Category } from '../models/category';
import { DatabaseError, NotFoundError } from '../errors';
import { logger } from '../logger';

export class CategoryService {
  async createCategory(categoryData) {
    try {
      const category = new Category(categoryData);
      await category.save();
      return category;
    } catch (error) {
      logger.error('Error creating category:', error);
      throw new DatabaseError('Error creating category');
    }
  }

  async getCategoryById(categoryId) {
    try {
      const category = await Category.findById(categoryId);
      if (!category) throw new NotFoundError('Category not found');
      return category;
    } catch (error) {
      logger.error('Error fetching category:', error);
      throw new DatabaseError('Error fetching category');
    }
  }

  async updateCategory(categoryId, updateData) {
    try {
      const category = await Category.findByIdAndUpdate(categoryId, updateData, { new: true });
      if (!category) throw new NotFoundError('Category not found');
      return category;
    } catch (error) {
      logger.error('Error updating category:', error);
      throw new DatabaseError('Error updating category');
    }
  }

  async deleteCategory(categoryId) {
    try {
      const category = await Category.findByIdAndDelete(categoryId);
      if (!category) throw new NotFoundError('Category not found');
      return category;
    } catch (error) {
      logger.error('Error deleting category:', error);
      throw new DatabaseError('Error deleting category');
    }
  }
}
