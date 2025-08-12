import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import { promisify } from 'util';
import { User } from '../models/user';
import { Logger } from '../utils/logger';

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h';

interface DecodedToken {
  id: string;
  iat: number;
  exp: number;
}

export class AuthService {
  private static logger = new Logger('AuthService');

  public static async generateToken(userId: string): Promise<string> {
    try {
      return jwt.sign({ id: userId }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    } catch (error) {
      this.logger.error('Error generating token', error);
      throw new Error('Token generation failed');
    }
  }

  public static async verifyToken(token: string): Promise<DecodedToken> {
    try {
      const decoded = await promisify(jwt.verify)(token, JWT_SECRET) as DecodedToken;
      return decoded;
    } catch (error) {
      this.logger.error('Error verifying token', error);
      throw new Error('Invalid token');
    }
  }

  public static async protect(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      let token;
      if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
      }

      if (!token) {
        return res.status(401).json({ message: 'You are not logged in!' });
      }

      const decoded = await this.verifyToken(token);

      const currentUser = await User.findById(decoded.id);
      if (!currentUser) {
        return res.status(401).json({ message: 'The user belonging to this token no longer exists.' });
      }

      req.user = currentUser;
      next();
    } catch (error) {
      this.logger.error('Error protecting route', error);
      res.status(401).json({ message: 'Unauthorized' });
    }
  }

  public static async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: 'Please provide email and password' });
      }

      const user = await User.findOne({ email }).select('+password');

      if (!user || !(await user.correctPassword(password, user.password))) {
        return res.status(401).json({ message: 'Incorrect email or password' });
      }

      const token = await this.generateToken(user.id);
      res.status(200).json({ token });
    } catch (error) {
      this.logger.error('Error logging in', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
}
