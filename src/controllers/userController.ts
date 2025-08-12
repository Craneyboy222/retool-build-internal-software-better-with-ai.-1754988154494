import { Request, Response } from 'express';
import { UserService } from '../services/userService';
import { validationResult } from 'express-validator';
import { ErrorHandler } from '../utils/errorHandler';
import { Logger } from '../utils/logger';

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  public async getAllUsers(req: Request, res: Response): Promise<void> {
    try {
      const users = await this.userService.getAllUsers();
      res.status(200).json(users);
    } catch (error) {
      Logger.error('Error fetching users', error);
      ErrorHandler.handleError(res, error);
    }
  }

  public async createUser(req: Request, res: Response): Promise<void> {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const user = await this.userService.createUser(req.body);
      res.status(201).json(user);
    } catch (error) {
      Logger.error('Error creating user', error);
      ErrorHandler.handleError(res, error);
    }
  }

  public async getUserById(req: Request, res: Response): Promise<void> {
    try {
      const user = await this.userService.getUserById(req.params.id);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      res.status(200).json(user);
    } catch (error) {
      Logger.error('Error fetching user by ID', error);
      ErrorHandler.handleError(res, error);
    }
  }

  public async updateUser(req: Request, res: Response): Promise<void> {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const user = await this.userService.updateUser(req.params.id, req.body);
      res.status(200).json(user);
    } catch (error) {
      Logger.error('Error updating user', error);
      ErrorHandler.handleError(res, error);
    }
  }

  public async deleteUser(req: Request, res: Response): Promise<void> {
    try {
      await this.userService.deleteUser(req.params.id);
      res.status(204).send();
    } catch (error) {
      Logger.error('Error deleting user', error);
      ErrorHandler.handleError(res, error);
    }
  }
}
