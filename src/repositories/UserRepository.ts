import { Pool } from 'pg';
import { EntityManager, Connection } from 'typeorm';

class UserRepository {
  private connection: Connection;

  constructor(connection: Connection) {
    this.connection = connection;
  }

  async createUser(data: any): Promise<any> {
    try {
      const user = this.connection.manager.create('User', data);
      return await this.connection.manager.save(user);
    } catch (error) {
      console.error('Error creating user:', error);
      throw new Error('Failed to create user');
    }
  }

  async getUserById(id: number): Promise<any> {
    try {
      return await this.connection.manager.findOne('User', id);
    } catch (error) {
      console.error('Error retrieving user:', error);
      throw new Error('Failed to retrieve user');
    }
  }

  async updateUser(id: number, data: any): Promise<any> {
    try {
      await this.connection.manager.update('User', id, data);
      return this.getUserById(id);
    } catch (error) {
      console.error('Error updating user:', error);
      throw new Error('Failed to update user');
    }
  }

  async deleteUser(id: number): Promise<void> {
    try {
      await this.connection.manager.delete('User', id);
    } catch (error) {
      console.error('Error deleting user:', error);
      throw new Error('Failed to delete user');
    }
  }
}

export default UserRepository;
