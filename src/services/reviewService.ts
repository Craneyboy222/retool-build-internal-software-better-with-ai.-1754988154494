import { Review } from '../models/review';
import { DatabaseError, NotFoundError } from '../errors';
import { logger } from '../logger';

export class ReviewService {
  async createReview(reviewData) {
    try {
      const review = new Review(reviewData);
      await review.save();
      return review;
    } catch (error) {
      logger.error('Error creating review:', error);
      throw new DatabaseError('Error creating review');
    }
  }

  async getReviewById(reviewId) {
    try {
      const review = await Review.findById(reviewId);
      if (!review) throw new NotFoundError('Review not found');
      return review;
    } catch (error) {
      logger.error('Error fetching review:', error);
      throw new DatabaseError('Error fetching review');
    }
  }

  async updateReview(reviewId, updateData) {
    try {
      const review = await Review.findByIdAndUpdate(reviewId, updateData, { new: true });
      if (!review) throw new NotFoundError('Review not found');
      return review;
    } catch (error) {
      logger.error('Error updating review:', error);
      throw new DatabaseError('Error updating review');
    }
  }

  async deleteReview(reviewId) {
    try {
      const review = await Review.findByIdAndDelete(reviewId);
      if (!review) throw new NotFoundError('Review not found');
      return review;
    } catch (error) {
      logger.error('Error deleting review:', error);
      throw new DatabaseError('Error deleting review');
    }
  }
}
