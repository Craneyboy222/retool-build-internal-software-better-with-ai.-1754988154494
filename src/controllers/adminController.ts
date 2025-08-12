import { Request, Response } from 'express';
import { AdminService } from '../services/adminService';
import { ErrorHandler } from '../utils/errorHandler';
import { Logger } from '../utils/logger';

export class AdminController {
  private adminService: AdminService;

  constructor() {
    this.adminService = new AdminService();
  }

  public async getDashboardStats(req: Request, res: Response): Promise<void> {
    try {
      const stats = await this.adminService.getDashboardStats();
      res.status(200).json(stats);
    } catch (error) {
      Logger.error('Error fetching dashboard stats', error);
      ErrorHandler.handleError(res, error);
    }
  }

  public async performAdminTask(req: Request, res: Response): Promise<void> {
    try {
      const result = await this.adminService.performAdminTask(req.body);
      res.status(200).json(result);
    } catch (error) {
      Logger.error('Error performing admin task', error);
      ErrorHandler.handleError(res, error);
    }
  }
}
