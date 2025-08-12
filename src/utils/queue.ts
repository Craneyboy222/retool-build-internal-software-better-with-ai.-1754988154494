import Bull from 'bull';
import winston from 'winston';

const queue = new Bull('task-queue');

export const addToQueue = async (taskName: string, data: any) => {
    try {
        await queue.add(taskName, data);
    } catch (error) {
        winston.error(`Queue add error: ${error.message}`);
    }
};

export const processQueue = (taskName: string, callback: Function) => {
    try {
        queue.process(taskName, async (job) => {
            await callback(job);
        });
    } catch (error) {
        winston.error(`Queue process error: ${error.message}`);
    }
};