/* Logging configuration */
import { createLogger, format, transports } from 'winston';
import { LOG_LEVELS, DEFAULT_LOG_LEVEL } from './constants';

const logger = createLogger({
  level: DEFAULT_LOG_LEVEL,
  format: format.combine(
    format.timestamp(),
    format.printf(({ timestamp, level, message }) => `${timestamp} ${level}: ${message}`)
  ),
  transports: [
    new transports.Console(),
    new transports.File({ filename: 'app.log' })
  ]
});

export default logger;