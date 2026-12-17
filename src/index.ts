import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';
import customersRouter from './routes/customers.routes';
import productsRouter from './routes/products.routes';
import ordersRouter from './routes/orders.routes';
import { AppError } from './types/domain.types';

const app = express();
const PORT = 3000;

// Parse JSON request bodies
app.use(express.json());

// Load the OpenAPI contract and serve Swagger UI at /api-docs
const swaggerDocument = YAML.load(path.join(process.cwd(), 'openapi.yaml'));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// API routers
app.use('/api/v1/customers', customersRouter);
app.use('/api/v1/products', productsRouter);
app.use('/api/v1/orders', ordersRouter);

// 404 for any route that does not exist
app.use((req: Request, _res: Response, next: NextFunction) => {
  next(new AppError(404, `Route ${req.method} ${req.originalUrl} not found`));
});

// Central error handler: always returns ErrorResponse JSON { status, message }
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof AppError) {
    res.status(err.status).json({ status: err.status, message: err.message });
    return;
  }
  // Invalid JSON body sent by the client
  if (err.type === 'entity.parse.failed') {
    res.status(400).json({ status: 400, message: 'Invalid JSON body' });
    return;
  }
  console.error(err);
  res.status(500).json({ status: 500, message: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Swagger UI at http://localhost:${PORT}/api-docs`);
});
