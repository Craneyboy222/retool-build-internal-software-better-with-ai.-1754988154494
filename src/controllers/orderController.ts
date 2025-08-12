import { Request, Response } from 'express';
import { OrderService } from '../services/orderService';
import { validationResult } from 'express-validator';
import { ErrorHandler } from '../utils/errorHandler';
import { Logger } from '../utils/logger';

export class OrderController {
  private orderService: OrderService;

  constructor() {
    this.orderService = new OrderService();
  }

  public async getAllOrders(req: Request, res: Response): Promise<void> {
    try {
      const orders = await this.orderService.getAllOrders();
      res.status(200).json(orders);
    } catch (error) {
      Logger.error('Error fetching orders', error);
      ErrorHandler.handleError(res, error);
    }
  }

  public async createOrder(req: Request, res: Response): Promise<void> {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const order = await this.orderService.createOrder(req.body);
      res.status(201).json(order);
    } catch (error) {
      Logger.error('Error creating order', error);
      ErrorHandler.handleError(res, error);
    }
  }

  public async getOrderById(req: Request, res: Response): Promise<void> {
    try {
      const order = await this.orderService.getOrderById(req.params.id);
      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }
      res.status(200).json(order);
    } catch (error) {
      Logger.error('Error fetching order by ID', error);
      ErrorHandler.handleError(res, error);
    }
  }

  public async updateOrder(req: Request, res: Response): Promise<void> {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const order = await this.orderService.updateOrder(req.params.id, req.body);
      res.status(200).json(order);
    } catch (error) {
      Logger.error('Error updating order', error);
      ErrorHandler.handleError(res, error);
    }
  }

  public async deleteOrder(req: Request, res: Response): Promise<void> {
    try {
      await this.orderService.deleteOrder(req.params.id);
      res.status(204).send();
    } catch (error) {
      Logger.error('Error deleting order', error);
      ErrorHandler.handleError(res, error);
    }
  }
}
