// Domain types that match the schemas in openapi.yaml

export interface Customer {
  id: number;
  fullName: string;
  email: string;
  phone?: string;
}

export interface Product {
  id: number;
  name: string;
  category: string;
  unitPrice: number;
}

export interface OrderSummary {
  orderId: number;
  customerName: string;
  productName: string;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
}

// Custom error with an HTTP status code (used by the central error handler)
export class AppError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
    this.name = 'AppError';
  }
}
