import { Request, Response } from 'express';
import { AuthService } from '../services/authService';
import { validationResult } from 'express-validator';
import { ErrorHandler } from '../utils/errorHandler';
import { Logger } from '../utils/logger';

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  public async login(req: Request, res: Response): Promise<void> {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const token = await this.authService.login(req.body.email, req.body.password);
      res.status(200).json({ token });
    } catch (error) {
      Logger.error('Error logging in', error);
      ErrorHandler.handleError(res, error);
    }
  }

  public async register(req: Request, res: Response): Promise<void> {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const user = await this.authService.register(req.body);
      res.status(201).json(user);
    } catch (error) {
      Logger.error('Error registering user', error);
      ErrorHandler.handleError(res, error);
    }
  }
}
