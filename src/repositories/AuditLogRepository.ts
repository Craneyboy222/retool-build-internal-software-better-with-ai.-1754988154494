import { Connection } from 'typeorm';

class AuditLogRepository {
  private connection: Connection;

  constructor(connection: Connection) {
    this.connection = connection;
  }

  async createAuditLog(data: any): Promise<any> {
    try {
      const auditLog = this.connection.manager.create('AuditLog', data);
      return await this.connection.manager.save(auditLog);
    } catch (error) {
      console.error('Error creating audit log:', error);
      throw new Error('Failed to create audit log');
    }
  }

  async getAuditLogById(id: number): Promise<any> {
    try {
      return await this.connection.manager.findOne('AuditLog', id);
    } catch (error) {
      console.error('Error retrieving audit log:', error);
      throw new Error('Failed to retrieve audit log');
    }
  }

  async updateAuditLog(id: number, data: any): Promise<any> {
    try {
      await this.connection.manager.update('AuditLog', id, data);
      return this.getAuditLogById(id);
    } catch (error) {
      console.error('Error updating audit log:', error);
      throw new Error('Failed to update audit log');
    }
  }

  async deleteAuditLog(id: number): Promise<void> {
    try {
      await this.connection.manager.delete('AuditLog', id);
    } catch (error) {
      console.error('Error deleting audit log:', error);
      throw new Error('Failed to delete audit log');
    }
  }
}

export default AuditLogRepository;
