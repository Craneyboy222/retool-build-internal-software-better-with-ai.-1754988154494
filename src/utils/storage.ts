import AWS from 'aws-sdk';
import winston from 'winston';

AWS.config.update({ region: 'us-west-2' });
const s3 = new AWS.S3();

export const uploadFile = async (bucketName: string, key: string, body: Buffer) => {
    try {
        const params = { Bucket: bucketName, Key: key, Body: body };
        await s3.upload(params).promise();
    } catch (error) {
        winston.error(`S3 upload error: ${error.message}`);
    }
};

export const getFile = async (bucketName: string, key: string) => {
    try {
        const params = { Bucket: bucketName, Key: key };
        const data = await s3.getObject(params).promise();
        return data.Body;
    } catch (error) {
        winston.error(`S3 get error: ${error.message}`);
        return null;
    }
};