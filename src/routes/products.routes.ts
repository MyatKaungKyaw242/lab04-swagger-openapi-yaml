import { Router, Request, Response } from 'express';
import { AppError, Product } from '../types/domain.types';

const router = Router();

// In-memory data from the 216 workshop (exported so orders can use it)
export const products: Product[] = [
  { id: 101, name: 'Mechanical Keyboard', category: 'Peripherals', unitPrice: 2500 },
  { id: 102, name: 'Wireless Mouse', category: 'Peripherals', unitPrice: 890 },
  { id: 103, name: 'USB-C Hub', category: 'Accessories', unitPrice: 1290 },
];
let nextId = 104;

// Validate the request body for POST/PUT, throws 400 if invalid
function validateProduct(body: any): void {
  if (!body || typeof body.name !== 'string' || body.name.trim() === '') {
    throw new AppError(400, 'name is required');
  }
  if (typeof body.category !== 'string' || body.category.trim() === '') {
    throw new AppError(400, 'category is required');
  }
  if (typeof body.unitPrice !== 'number' || !Number.isFinite(body.unitPrice) || body.unitPrice <= 0) {
    throw new AppError(400, 'unitPrice must be a number greater than 0');
  }
}

// Parse the :id param, throws 400 if it is not a positive integer
function parseId(raw: string): number {
  const id = Number(raw);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError(400, 'id must be a positive integer');
  }
  return id;
}

// Find the array index of a product, throws 404 if not found
function findIndex(id: number): number {
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) {
    throw new AppError(404, `Product with id ${id} not found`);
  }
  return index;
}

// GET /api/v1/products?category=...
router.get('/', (req: Request, res: Response) => {
  const category = req.query.category;
  if (typeof category === 'string' && category !== '') {
    const filtered = products.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
    res.status(200).json(filtered);
    return;
  }
  res.status(200).json(products);
});

// GET /api/v1/products/:id
router.get('/:id', (req: Request<{ id: string }>, res: Response) => {
  const id = parseId(req.params.id);
  const index = findIndex(id);
  res.status(200).json(products[index]);
});

// POST /api/v1/products
router.post('/', (req: Request, res: Response) => {
  validateProduct(req.body);
  const { name, category, unitPrice } = req.body;
  const newProduct: Product = {
    id: nextId++,
    name: name.trim(),
    category: category.trim(),
    unitPrice,
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PUT /api/v1/products/:id
router.put('/:id', (req: Request<{ id: string }>, res: Response) => {
  const id = parseId(req.params.id);
  const index = findIndex(id);
  validateProduct(req.body);
  const { name, category, unitPrice } = req.body;
  const updated: Product = { id, name: name.trim(), category: category.trim(), unitPrice };
  products[index] = updated;
  res.status(200).json(updated);
});

// DELETE /api/v1/products/:id
router.delete('/:id', (req: Request<{ id: string }>, res: Response) => {
  const id = parseId(req.params.id);
  const index = findIndex(id);
  products.splice(index, 1);
  res.status(204).send();
});

export default router;
