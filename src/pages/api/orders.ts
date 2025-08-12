import { NextApiRequest, NextApiResponse } from 'next';
import jwt from 'jsonwebtoken';

interface Order {
  id: string;
  productId: string;
  quantity: number;
}

let orders: Order[] = [
  { id: '1', productId: '1', quantity: 2 },
  { id: '2', productId: '2', quantity: 1 }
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
        res.status(200).json(orders);
        break;
      case 'POST':
        const { productId, quantity } = req.body;
        const newOrder: Order = { id: (orders.length + 1).toString(), productId, quantity };
        orders.push(newOrder);
        res.status(201).json(newOrder);
        break;
      case 'PUT':
        const { id, updatedProductId, updatedQuantity } = req.body;
        orders = orders.map(order => order.id === id ? { ...order, productId: updatedProductId, quantity: updatedQuantity } : order);
        res.status(200).json(orders.find(order => order.id === id));
        break;
      case 'DELETE':
        const { deleteId } = req.body;
        orders = orders.filter(order => order.id !== deleteId);
        res.status(204).end();
        break;
      default:
        res.status(405).json({ error: 'Method not allowed' });
    }
  });
}