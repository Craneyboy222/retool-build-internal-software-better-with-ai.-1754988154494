import { Connection } from 'typeorm';

class OrderRepository {
  private connection: Connection;

  constructor(connection: Connection) {
    this.connection = connection;
  }

  async createOrder(data: any): Promise<any> {
    try {
      const order = this.connection.manager.create('Order', data);
      return await this.connection.manager.save(order);
    } catch (error) {
      console.error('Error creating order:', error);
      throw new Error('Failed to create order');
    }
  }

  async getOrderById(id: number): Promise<any> {
    try {
      return await this.connection.manager.findOne('Order', id);
    } catch (error) {
      console.error('Error retrieving order:', error);
      throw new Error('Failed to retrieve order');
    }
  }

  async updateOrder(id: number, data: any): Promise<any> {
    try {
      await this.connection.manager.update('Order', id, data);
      return this.getOrderById(id);
    } catch (error) {
      console.error('Error updating order:', error);
      throw new Error('Failed to update order');
    }
  }

  async deleteOrder(id: number): Promise<void> {
    try {
      await this.connection.manager.delete('Order', id);
    } catch (error) {
      console.error('Error deleting order:', error);
      throw new Error('Failed to delete order');
    }
  }
}

export default OrderRepository;
