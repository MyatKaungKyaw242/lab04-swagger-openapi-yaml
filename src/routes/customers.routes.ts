import { Router, Request, Response } from 'express';
import { AppError, Customer } from '../types/domain.types';

const router = Router();

// In-memory data (exported so the orders router can look up customers)
export const customers: Customer[] = [
  { id: 1, fullName: 'Somchai S.', email: 'somchai@example.com' },
  { id: 2, fullName: 'Malee P.', email: 'malee@example.com' },
];
let nextId = 3;

// Simple email check: something@something.something
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validate the request body for POST/PUT, throws 400 if invalid
function validateCustomer(body: any): void {
  if (!body || typeof body.fullName !== 'string' || body.fullName.trim().length < 2) {
    throw new AppError(400, 'fullName is required and must be at least 2 characters');
  }
  if (typeof body.email !== 'string' || !EMAIL_REGEX.test(body.email)) {
    throw new AppError(400, 'email is required and must be a valid email address');
  }
  if (body.phone !== undefined && typeof body.phone !== 'string') {
    throw new AppError(400, 'phone must be a string');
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

// Find the array index of a customer, throws 404 if not found
function findIndex(id: number): number {
  const index = customers.findIndex((c) => c.id === id);
  if (index === -1) {
    throw new AppError(404, `Customer with id ${id} not found`);
  }
  return index;
}

// GET /api/v1/customers
router.get('/', (_req: Request, res: Response) => {
  res.status(200).json(customers);
});

// POST /api/v1/customers
router.post('/', (req: Request, res: Response) => {
  validateCustomer(req.body);
  const { fullName, email, phone } = req.body;
  const newCustomer: Customer = { id: nextId++, fullName: fullName.trim(), email };
  if (phone !== undefined) newCustomer.phone = phone;
  customers.push(newCustomer);
  res.status(201).json(newCustomer);
});

// PUT /api/v1/customers/:id
router.put('/:id', (req: Request<{ id: string }>, res: Response) => {
  const id = parseId(req.params.id);
  const index = findIndex(id);
  validateCustomer(req.body);
  const { fullName, email, phone } = req.body;
  const updated: Customer = { id, fullName: fullName.trim(), email };
  if (phone !== undefined) updated.phone = phone;
  customers[index] = updated;
  res.status(200).json(updated);
});

// DELETE /api/v1/customers/:id
router.delete('/:id', (req: Request<{ id: string }>, res: Response) => {
  const id = parseId(req.params.id);
  const index = findIndex(id);
  customers.splice(index, 1);
  res.status(204).send();
});

export default router;
