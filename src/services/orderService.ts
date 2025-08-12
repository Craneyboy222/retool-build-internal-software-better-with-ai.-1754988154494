import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { OrderModel } from '../models/orderModel';
import { validateOrder, Order } from '../validators/orderValidator';
import { authenticateUser, authorizeRole } from '../middleware/authMiddleware';
import { logger } from '../utils/logger';

interface OrderService {
  createOrder(req: Request, res: Response, next: NextFunction): Promise<void>;
  getOrder(req: Request, res: Response, next: NextFunction): Promise<void>;
  updateOrder(req: Request, res: Response, next: NextFunction): Promise<void>;
  deleteOrder(req: Request, res: Response, next: NextFunction): Promise<void>;
}

class OrderServiceImpl implements OrderService {
  async createOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = req.user.id;
      const orderData: Order = req.body;

      // Validate request
      const { error } = validateOrder(orderData);
      if (error) {
        logger.error(`Validation error: ${error.details[0].message}`);
        return res.status(400).json({ error: error.details[0].message });
      }

      // Create new order
      const orderId = uuidv4();
      const newOrder = new OrderModel({ ...orderData, orderId, userId });
      await newOrder.save();

      logger.info(`Order created with ID: ${orderId}`);
      res.status(201).json(newOrder);
    } catch (error) {
      logger.error(`Error creating order: ${error.message}`);
      next(error);
    }
  }

  async getOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { orderId } = req.params;
      const order = await OrderModel.findOne({ orderId });

      if (!order) {
        logger.warn(`Order not found: ${orderId}`);
        return res.status(404).json({ error: 'Order not found' });
      }

      res.status(200).json(order);
    } catch (error) {
      logger.error(`Error fetching order: ${error.message}`);
      next(error);
    }
  }

  async updateOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { orderId } = req.params;
      const updateData: Order = req.body;

      // Validate request
      const { error } = validateOrder(updateData);
      if (error) {
        logger.error(`Validation error: ${error.details[0].message}`);
        return res.status(400).json({ error: error.details[0].message });
      }

      const updatedOrder = await OrderModel.findOneAndUpdate({ orderId }, updateData, { new: true });

      if (!updatedOrder) {
        logger.warn(`Order not found: ${orderId}`);
        return res.status(404).json({ error: 'Order not found' });
      }

      logger.info(`Order updated with ID: ${orderId}`);
      res.status(200).json(updatedOrder);
    } catch (error) {
      logger.error(`Error updating order: ${error.message}`);
      next(error);
    }
  }

  async deleteOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { orderId } = req.params;
      const deletedOrder = await OrderModel.findOneAndDelete({ orderId });

      if (!deletedOrder) {
        logger.warn(`Order not found: ${orderId}`);
        return res.status(404).json({ error: 'Order not found' });
      }

      logger.info(`Order deleted with ID: ${orderId}`);
      res.status(200).json({ message: 'Order deleted successfully' });
    } catch (error) {
      logger.error(`Error deleting order: ${error.message}`);
      next(error);
    }
  }
}

export const orderService = new OrderServiceImpl();
