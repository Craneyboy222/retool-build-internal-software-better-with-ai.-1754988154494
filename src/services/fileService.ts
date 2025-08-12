
import AWS from 'aws-sdk';
import { logError } from '../utils/logger';

const s3 = new AWS.S3();

export class FileService {
  public async uploadFile(bucketName: string, key: string, body: Buffer): Promise<string | null> {
    try {
      const params = {
        Bucket: bucketName,
        Key: key,
        Body: body,
      };
      const data = await s3.upload(params).promise();
      return data.Location;
    } catch (error) {
      logError('FileService.uploadFile', error);
      return null;
    }
  }
}