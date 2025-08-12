import express, { Request, Response, NextFunction } from 'express';
import { checkAuth, checkRole } from '../middleware/auth';
import { validateProduct, validateId } from '../middleware/validators';
import { createProduct, getProducts, getProductById, updateProduct, deleteProduct } from '../controllers/productController';
import { Product } from '../types/product';

const router = express.Router();

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal Server Error' });
};

// GET /api/products - Get all products
router.get('/', checkAuth, checkRole(['admin', 'manager']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const products: Product[] = await getProducts();
    res.json(products);
  } catch (error) {
    next(error);
  }
});

// GET /api/products/:id - Get a product by ID
router.get('/:id', checkAuth, checkRole(['admin', 'manager', 'user']), validateId, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const product = await getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    next(error);
  }
});

// POST /api/products - Create a new product
router.post('/', checkAuth, checkRole(['admin', 'manager']), validateProduct, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const newProduct = await createProduct(req.body);
    res.status(201).json(newProduct);
  } catch (error) {
    next(error);
  }
});

// PUT /api/products/:id - Update a product by ID
router.put('/:id', checkAuth, checkRole(['admin', 'manager']), validateId, validateProduct, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const updatedProduct = await updateProduct(req.params.id, req.body);
    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(updatedProduct);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/products/:id - Delete a product by ID
router.delete('/:id', checkAuth, checkRole(['admin']), validateId, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const deleted = await deleteProduct(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

// Use the error handling middleware
router.use(errorHandler);

export default router;
