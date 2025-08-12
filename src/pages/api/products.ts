import { NextApiRequest, NextApiResponse } from 'next';
import jwt from 'jsonwebtoken';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
}

let products: Product[] = [
  { id: '1', name: 'Product 1', price: 100, category: 'Category 1' },
  { id: '2', name: 'Product 2', price: 200, category: 'Category 2' }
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
        res.status(200).json(products);
        break;
      case 'POST':
        const { name, price, category } = req.body;
        const newProduct: Product = { id: (products.length + 1).toString(), name, price, category };
        products.push(newProduct);
        res.status(201).json(newProduct);
        break;
      case 'PUT':
        const { id, updatedName, updatedPrice, updatedCategory } = req.body;
        products = products.map(product => product.id === id ? { ...product, name: updatedName, price: updatedPrice, category: updatedCategory } : product);
        res.status(200).json(products.find(product => product.id === id));
        break;
      case 'DELETE':
        const { deleteId } = req.body;
        products = products.filter(product => product.id !== deleteId);
        res.status(204).end();
        break;
      default:
        res.status(405).json({ error: 'Method not allowed' });
    }
  });
}