import { Connection } from 'typeorm';

class ReviewRepository {
  private connection: Connection;

  constructor(connection: Connection) {
    this.connection = connection;
  }

  async createReview(data: any): Promise<any> {
    try {
      const review = this.connection.manager.create('Review', data);
      return await this.connection.manager.save(review);
    } catch (error) {
      console.error('Error creating review:', error);
      throw new Error('Failed to create review');
    }
  }

  async getReviewById(id: number): Promise<any> {
    try {
      return await this.connection.manager.findOne('Review', id);
    } catch (error) {
      console.error('Error retrieving review:', error);
      throw new Error('Failed to retrieve review');
    }
  }

  async updateReview(id: number, data: any): Promise<any> {
    try {
      await this.connection.manager.update('Review', id, data);
      return this.getReviewById(id);
    } catch (error) {
      console.error('Error updating review:', error);
      throw new Error('Failed to update review');
    }
  }

  async deleteReview(id: number): Promise<void> {
    try {
      await this.connection.manager.delete('Review', id);
    } catch (error) {
      console.error('Error deleting review:', error);
      throw new Error('Failed to delete review');
    }
  }
}

export default ReviewRepository;
