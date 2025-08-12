import { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';
import { logger } from '../utils/logger';

// Constants for JWT
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const JWT_EXPIRATION = '1h';

// User Registration
export const registerUser = async (req: Request, res: Response, next: NextFunction) => {
  await body('email').isEmail().run(req);
  await body('password').isLength({ min: 6 }).run(req);

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { email, password } = req.body;
    const existingUser = await User.findOne({ where: { email } });

    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({ email, password: hashedPassword });

    res.status(201).json({ message: 'User registered successfully', userId: newUser.id });
  } catch (error) {
    logger.error('Error registering user', error);
    next(error);
  }
};

// User Login
export const loginUser = async (req: Request, res: Response, next: NextFunction) => {
  await body('email').isEmail().run(req);
  await body('password').notEmpty().run(req);

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, { expiresIn: JWT_EXPIRATION });

    res.status(200).json({ message: 'Login successful', token });
  } catch (error) {
    logger.error('Error logging in user', error);
    next(error);
  }
};

// Middleware for Authentication
export const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access denied, token missing' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// User model definition (as an example for context)
// interface User {
//   id: string;
//   email: string;
//   password: string;
// }

// Logger utility for comprehensive error handling and logging
export const logger = {
  error: (message: string, error: any) => {
    console.error(`[ERROR] ${message}:`, error);
  },
  info: (message: string) => {
    console.log(`[INFO] ${message}`);
  }
};
