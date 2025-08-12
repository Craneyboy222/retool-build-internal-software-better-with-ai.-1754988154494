import express, { Request, Response, NextFunction } from 'express';
import { checkAdminAuth } from '../middleware/auth';
import { handleErrors } from '../middleware/errorHandler';
import { body, validationResult } from 'express-validator';
import { getUserById, updateUser, deleteUser } from '../controllers/userController';
import { getToolById, updateTool, deleteTool } from '../controllers/toolController';
import { connectDatabase, updateConnection, deleteConnection } from '../controllers/connectionController';
import { getLogs, deleteLog } from '../controllers/logController';
import logger from '../utils/logger';

const router = express.Router();

// Middleware for admin authentication
router.use(checkAdminAuth);

// Error handling middleware
router.use(handleErrors);

// Route to get user by ID
router.get('/users/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await getUserById(req.params.id);
    res.json(user);
  } catch (error) {
    logger.error('Error fetching user:', error);
    next(error);
  }
});

// Route to update user
router.put('/users/:id',
  body('email').isEmail(),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const updatedUser = await updateUser(req.params.id, req.body);
      res.json(updatedUser);
    } catch (error) {
      logger.error('Error updating user:', error);
      next(error);
    }
  }
);

// Route to delete user
router.delete('/users/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteUser(req.params.id);
    res.status(204).send();
  } catch (error) {
    logger.error('Error deleting user:', error);
    next(error);
  }
});

// Route to get tool by ID
router.get('/tools/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const tool = await getToolById(req.params.id);
    res.json(tool);
  } catch (error) {
    logger.error('Error fetching tool:', error);
    next(error);
  }
});

// Route to update tool
router.put('/tools/:id',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const updatedTool = await updateTool(req.params.id, req.body);
      res.json(updatedTool);
    } catch (error) {
      logger.error('Error updating tool:', error);
      next(error);
    }
  }
);

// Route to delete tool
router.delete('/tools/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteTool(req.params.id);
    res.status(204).send();
  } catch (error) {
    logger.error('Error deleting tool:', error);
    next(error);
  }
});

// Route to connect to a database
router.post('/connections',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const connection = await connectDatabase(req.body);
      res.json(connection);
    } catch (error) {
      logger.error('Error connecting to database:', error);
      next(error);
    }
  }
);

// Route to update connection
router.put('/connections/:id',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const updatedConnection = await updateConnection(req.params.id, req.body);
      res.json(updatedConnection);
    } catch (error) {
      logger.error('Error updating connection:', error);
      next(error);
    }
  }
);

// Route to delete connection
router.delete('/connections/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteConnection(req.params.id);
    res.status(204).send();
  } catch (error) {
    logger.error('Error deleting connection:', error);
    next(error);
  }
});

// Route to get logs
router.get('/logs', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const logs = await getLogs();
    res.json(logs);
  } catch (error) {
    logger.error('Error fetching logs:', error);
    next(error);
  }
});

// Route to delete log
router.delete('/logs/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteLog(req.params.id);
    res.status(204).send();
  } catch (error) {
    logger.error('Error deleting log:', error);
    next(error);
  }
});

export default router;
