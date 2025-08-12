
import Queue from 'bull';
import { logError, logInfo } from '../utils/logger';

const jobQueue = new Queue('jobQueue');

export class QueueService {
  public async addJob(data: any): Promise<void> {
    try {
      await jobQueue.add(data);
    } catch (error) {
      logError('QueueService.addJob', error);
    }
  }

  public async processJobs(): Promise<void> {
    jobQueue.process(async (job) => {
      try {
        // Process job
        logInfo(`Processing job ${job.id}`);
      } catch (error) {
        logError('QueueService.processJobs', error);
      }
    });
  }
}