import { Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import { validateInput } from '../utils/security';

export const securityMiddleware = [
  helmet(),
  (req: Request, res: Response, next: NextFunction) => {
    if (!validateInput(req.body)) {
      return res.status(400).send('Invalid input');
    }
    next();
  }
];