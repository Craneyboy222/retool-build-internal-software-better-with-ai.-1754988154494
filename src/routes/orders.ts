import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateUser, authorizeRole } from '../middleware/auth';
import { createOrder, getOrder, updateOrder, deleteOrder } from '../services/orderService';
import { logger } from '../utils/logger';

type Order = {
  id: string;
  userId: string;
  items: Array<{ productId: string; quantity: number }>;
  total: number;
  status: 'pending' | 'completed' | 'canceled';
  createdAt: Date;
  updatedAt: Date;
};

const router = express.Router();

// Middleware to handle validation results
const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Create a new order
router.post(
  '/',
  authenticateUser,
  authorizeRole(['user', 'admin']),
  body('userId').isUUID(),
  body('items').isArray(),
  body('total').isFloat({ gt: 0 }),
  body('status').isIn(['pending', 'completed', 'canceled']),
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const orderData: Order = req.body;
      const newOrder = await createOrder(orderData);
      res.status(201).json(newOrder);
    } catch (error) {
      logger.error('Error creating order:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// Get an order by ID
router.get(
  '/:orderId',
  authenticateUser,
  authorizeRole(['user', 'admin']),
  param('orderId').isUUID(),
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const { orderId } = req.params;
      const order = await getOrder(orderId);
      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.status(200).json(order);
    } catch (error) {
      logger.error('Error fetching order:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// Update an order by ID
router.put(
  '/:orderId',
  authenticateUser,
  authorizeRole(['admin']),
  param('orderId').isUUID(),
  body('status').optional().isIn(['pending', 'completed', 'canceled']),
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const { orderId } = req.params;
      const orderData: Partial<Order> = req.body;
      const updatedOrder = await updateOrder(orderId, orderData);
      if (!updatedOrder) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.status(200).json(updatedOrder);
    } catch (error) {
      logger.error('Error updating order:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// Delete an order by ID
router.delete(
  '/:orderId',
  authenticateUser,
  authorizeRole(['admin']),
  param('orderId').isUUID(),
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const { orderId } = req.params;
      const success = await deleteOrder(orderId);
      if (!success) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.status(204).send();
    } catch (error) {
      logger.error('Error deleting order:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

export default router;
