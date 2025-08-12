import { Notification } from '../models/notification';
import { DatabaseError } from '../errors';
import { logger } from '../logger';
import { EventEmitter } from 'events';

export class NotificationService {
  private eventEmitter = new EventEmitter();

  async createNotification(notificationData) {
    try {
      const notification = new Notification(notificationData);
      await notification.save();
      this.eventEmitter.emit('newNotification', notification);
      return notification;
    } catch (error) {
      logger.error('Error creating notification:', error);
      throw new DatabaseError('Error creating notification');
    }
  }

  onNewNotification(listener) {
    this.eventEmitter.on('newNotification', listener);
  }
}
