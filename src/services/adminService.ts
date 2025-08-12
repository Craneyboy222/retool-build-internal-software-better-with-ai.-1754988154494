
import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../middleware/authMiddleware';
import { User, Role } from '../models/userModel';
import { logError } from '../utils/logger';

export class AdminService {
  public async getAllUsers(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const users = await User.find();
      res.status(200).json(users);
    } catch (error) {
      logError('AdminService.getAllUsers', error);
      res.status(500).json({ message: 'Error retrieving users' });
    }
  }

  public async updateUserRole(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { userId, role } = req.body;
      const user = await User.findById(userId);
      if (user) {
        user.role = role;
        await user.save();
        res.status(200).json({ message: 'User role updated successfully' });
      } else {
        res.status(404).json({ message: 'User not found' });
      }
    } catch (error) {
      logError('AdminService.updateUserRole', error);
      res.status(500).json({ message: 'Error updating user role' });
    }
  }
}