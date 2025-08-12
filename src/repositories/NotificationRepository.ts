import { Connection } from 'typeorm';

class NotificationRepository {
  private connection: Connection;

  constructor(connection: Connection) {
    this.connection = connection;
  }

  async createNotification(data: any): Promise<any> {
    try {
      const notification = this.connection.manager.create('Notification', data);
      return await this.connection.manager.save(notification);
    } catch (error) {
      console.error('Error creating notification:', error);
      throw new Error('Failed to create notification');
    }
  }

  async getNotificationById(id: number): Promise<any> {
    try {
      return await this.connection.manager.findOne('Notification', id);
    } catch (error) {
      console.error('Error retrieving notification:', error);
      throw new Error('Failed to retrieve notification');
    }
  }

  async updateNotification(id: number, data: any): Promise<any> {
    try {
      await this.connection.manager.update('Notification', id, data);
      return this.getNotificationById(id);
    } catch (error) {
      console.error('Error updating notification:', error);
      throw new Error('Failed to update notification');
    }
  }

  async deleteNotification(id: number): Promise<void> {
    try {
      await this.connection.manager.delete('Notification', id);
    } catch (error) {
      console.error('Error deleting notification:', error);
      throw new Error('Failed to delete notification');
    }
  }
}

export default NotificationRepository;
