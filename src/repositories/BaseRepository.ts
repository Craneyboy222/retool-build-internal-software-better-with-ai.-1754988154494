import { Connection } from 'typeorm';

abstract class BaseRepository<T> {
  protected connection: Connection;
  protected entity: string;

  constructor(connection: Connection, entity: string) {
    this.connection = connection;
    this.entity = entity;
  }

  async create(data: T): Promise<T> {
    try {
      const record = this.connection.manager.create(this.entity, data);
      return await this.connection.manager.save(record);
    } catch (error) {
      console.error(`Error creating ${this.entity}:`, error);
      throw new Error(`Failed to create ${this.entity}`);
    }
  }

  async findById(id: number): Promise<T | undefined> {
    try {
      return await this.connection.manager.findOne(this.entity, id);
    } catch (error) {
      console.error(`Error retrieving ${this.entity}:`, error);
      throw new Error(`Failed to retrieve ${this.entity}`);
    }
  }

  async update(id: number, data: Partial<T>): Promise<T | undefined> {
    try {
      await this.connection.manager.update(this.entity, id, data);
      return this.findById(id);
    } catch (error) {
      console.error(`Error updating ${this.entity}:`, error);
      throw new Error(`Failed to update ${this.entity}`);
    }
  }

  async delete(id: number): Promise<void> {
    try {
      await this.connection.manager.delete(this.entity, id);
    } catch (error) {
      console.error(`Error deleting ${this.entity}:`, error);
      throw new Error(`Failed to delete ${this.entity}`);
    }
  }
}

export default BaseRepository;
