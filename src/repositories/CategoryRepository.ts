import { Connection } from 'typeorm';

class CategoryRepository {
  private connection: Connection;

  constructor(connection: Connection) {
    this.connection = connection;
  }

  async createCategory(data: any): Promise<any> {
    try {
      const category = this.connection.manager.create('Category', data);
      return await this.connection.manager.save(category);
    } catch (error) {
      console.error('Error creating category:', error);
      throw new Error('Failed to create category');
    }
  }

  async getCategoryById(id: number): Promise<any> {
    try {
      return await this.connection.manager.findOne('Category', id);
    } catch (error) {
      console.error('Error retrieving category:', error);
      throw new Error('Failed to retrieve category');
    }
  }

  async updateCategory(id: number, data: any): Promise<any> {
    try {
      await this.connection.manager.update('Category', id, data);
      return this.getCategoryById(id);
    } catch (error) {
      console.error('Error updating category:', error);
      throw new Error('Failed to update category');
    }
  }

  async deleteCategory(id: number): Promise<void> {
    try {
      await this.connection.manager.delete('Category', id);
    } catch (error) {
      console.error('Error deleting category:', error);
      throw new Error('Failed to delete category');
    }
  }
}

export default CategoryRepository;
