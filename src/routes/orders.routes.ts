import { Router, Request, Response } from 'express';
import { AppError, OrderSummary } from '../types/domain.types';
import { customers } from './customers.routes';
import { products } from './products.routes';

const router = Router();

// In-memory list of saved orders
const orders: OrderSummary[] = [];
let nextOrderId = 1;

// GET /api/v1/orders
router.get('/', (_req: Request, res: Response) => {
  res.status(200).json(orders);
});

// POST /api/v1/orders
router.post('/', (req: Request, res: Response) => {
  const { customerId, productId, quantity } = req.body ?? {};

  // 400: check input types
  if (!Number.isInteger(customerId) || !Number.isInteger(productId)) {
    throw new AppError(400, 'customerId and productId must be integers');
  }
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new AppError(400, 'quantity must be an integer >= 1');
  }

  // 404: make sure the customer and product exist
  const customer = customers.find((c) => c.id === customerId);
  if (!customer) {
    throw new AppError(404, `Customer with id ${customerId} not found`);
  }
  const product = products.find((p) => p.id === productId);
  if (!product) {
    throw new AppError(404, `Product with id ${productId} not found`);
  }

  // Build and save the order summary
  const order: OrderSummary = {
    orderId: nextOrderId++,
    customerName: customer.fullName,
    productName: product.name,
    unitPrice: product.unitPrice,
    quantity,
    totalPrice: product.unitPrice * quantity,
  };
  orders.push(order);
  res.status(201).json(order);
});

export default router;
