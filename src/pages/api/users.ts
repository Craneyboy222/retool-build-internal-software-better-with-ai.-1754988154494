import { NextApiRequest, NextApiResponse } from 'next';
import jwt from 'jsonwebtoken';

interface User {
  id: string;
  username: string;
  role: string;
}

let users: User[] = [
  { id: '1', username: 'admin', role: 'admin' },
  { id: '2', username: 'user', role: 'user' }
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
        res.status(200).json(users);
        break;
      case 'POST':
        const { username, role } = req.body;
        const newUser: User = { id: (users.length + 1).toString(), username, role };
        users.push(newUser);
        res.status(201).json(newUser);
        break;
      case 'PUT':
        const { id, updatedUsername, updatedRole } = req.body;
        users = users.map(user => user.id === id ? { ...user, username: updatedUsername, role: updatedRole } : user);
        res.status(200).json(users.find(user => user.id === id));
        break;
      case 'DELETE':
        const { deleteId } = req.body;
        users = users.filter(user => user.id !== deleteId);
        res.status(204).end();
        break;
      default:
        res.status(405).json({ error: 'Method not allowed' });
    }
  });
}