import { NextApiRequest, NextApiResponse } from 'next';
import jwt from 'jsonwebtoken';

interface Category {
  id: string;
  name: string;
}

let categories: Category[] = [
  { id: '1', name: 'Category 1' },
  { id: '2', name: 'Category 2' }
];

const secretKey = process.env.JWT_SECRET || 'your-secret-key';

function authenticateToken(req: NextApiRequest, res: NextApiResponse, next: Function) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (token == null) return res.status(401).json({ error: 'Token required' });

  jwt.verify(token, secretKey, (err, user) => {
    if (err) return res.status(403).json({ error: 'Token invalid' });
    req.user = user;
    next();
  });
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  authenticateToken(req, res, () => {
    switch (req.method) {
      case 'GET':
        res.status(200).json(categories);
        break;
      case 'POST':
        const { name } = req.body;
        const newCategory: Category = { id: (categories.length + 1).toString(), name };
        categories.push(newCategory);
        res.status(201).json(newCategory);
        break;
      case 'PUT':
        const { id, updatedName } = req.body;
        categories = categories.map(category => category.id === id ? { ...category, name: updatedName } : category);
        res.status(200).json(categories.find(category => category.id === id));
        break;
      case 'DELETE':
        const { deleteId } = req.body;
        categories = categories.filter(category => category.id !== deleteId);
        res.status(204).end();
        break;
      default:
        res.status(405).json({ error: 'Method not allowed' });
    }
  });
}