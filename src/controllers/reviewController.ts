import { Request, Response } from 'express';
import { ReviewService } from '../services/reviewService';
import { validationResult } from 'express-validator';
import { ErrorHandler } from '../utils/errorHandler';
import { Logger } from '../utils/logger';

export class ReviewController {
  private reviewService: ReviewService;

  constructor() {
    this.reviewService = new ReviewService();
  }

  public async getAllReviews(req: Request, res: Response): Promise<void> {
    try {
      const reviews = await this.reviewService.getAllReviews();
      res.status(200).json(reviews);
    } catch (error) {
      Logger.error('Error fetching reviews', error);
      ErrorHandler.handleError(res, error);
    }
  }

  public async createReview(req: Request, res: Response): Promise<void> {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const review = await this.reviewService.createReview(req.body);
      res.status(201).json(review);
    } catch (error) {
      Logger.error('Error creating review', error);
      ErrorHandler.handleError(res, error);
    }
  }

  public async getReviewById(req: Request, res: Response): Promise<void> {
    try {
      const review = await this.reviewService.getReviewById(req.params.id);
      if (!review) {
        return res.status(404).json({ message: 'Review not found' });
      }
      res.status(200).json(review);
    } catch (error) {
      Logger.error('Error fetching review by ID', error);
      ErrorHandler.handleError(res, error);
    }
  }

  public async updateReview(req: Request, res: Response): Promise<void> {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      const review = await this.reviewService.updateReview(req.params.id, req.body);
      res.status(200).json(review);
    } catch (error) {
      Logger.error('Error updating review', error);
      ErrorHandler.handleError(res, error);
    }
  }

  public async deleteReview(req: Request, res: Response): Promise<void> {
    try {
      await this.reviewService.deleteReview(req.params.id);
      res.status(204).send();
    } catch (error) {
      Logger.error('Error deleting review', error);
      ErrorHandler.handleError(res, error);
    }
  }
}
