import { Connection } from 'typeorm';

class ProductRepository {
  private connection: Connection;

  constructor(connection: Connection) {
    this.connection = connection;
  }

  async createProduct(data: any): Promise<any> {
    try {
      const product = this.connection.manager.create('Product', data);
      return await this.connection.manager.save(product);
    } catch (error) {
      console.error('Error creating product:', error);
      throw new Error('Failed to create product');
    }
  }

  async getProductById(id: number): Promise<any> {
    try {
      return await this.connection.manager.findOne('Product', id);
    } catch (error) {
      console.error('Error retrieving product:', error);
      throw new Error('Failed to retrieve product');
    }
  }

  async updateProduct(id: number, data: any): Promise<any> {
    try {
      await this.connection.manager.update('Product', id, data);
      return this.getProductById(id);
    } catch (error) {
      console.error('Error updating product:', error);
      throw new Error('Failed to update product');
    }
  }

  async deleteProduct(id: number): Promise<void> {
    try {
      await this.connection.manager.delete('Product', id);
    } catch (error) {
      console.error('Error deleting product:', error);
      throw new Error('Failed to delete product');
    }
  }
}

export default ProductRepository;
