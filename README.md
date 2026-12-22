# Lab 04 – OpenAPI 3.0 (YAML) & Swagger UI

**Course:** 66-131217 Back-End Software Development

A small REST API for **customers**, **products** and **orders**, built with Node.js, Express and TypeScript.
The API contract is written by hand in `openapi.yaml` (OpenAPI 3.0.3) and served as interactive docs with Swagger UI.
All data is kept in memory (arrays), so it resets every time the server restarts.

## Tech Stack

- Node.js + Express.js
- TypeScript (run with `tsx` during development)
- `swagger-ui-express` – serves Swagger UI
- `yamljs` – loads `openapi.yaml`

## Project Structure

```
lab04-swagger-openapi-yaml/
├── openapi.yaml                   # OpenAPI 3.0.3 contract
├── src/
│   ├── types/domain.types.ts      # Customer, Product, OrderSummary interfaces + AppError class
│   ├── routes/customers.routes.ts
│   ├── routes/products.routes.ts
│   ├── routes/orders.routes.ts
│   └── index.ts                   # Express app, Swagger UI, routers, error handler
├── screenshots/                   # Test case screenshots
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## How to Install and Run

```bash
npm install
npm run dev
```

The server starts on **http://localhost:3000**.

Other scripts:

| Script          | What it does                          |
| --------------- | ------------------------------------- |
| `npm run dev`   | Run with `tsx watch` (auto reload)    |
| `npm run build` | Compile TypeScript to `dist/`         |
| `npm start`     | Run the compiled app from `dist/`     |

## Swagger UI

Open **http://localhost:3000/api-docs** in the browser to read the docs and try every endpoint with "Try it out".

## Endpoints

Base URL: `http://localhost:3000/api/v1`

| Method | Path               | Description                                 | Success |
| ------ | ------------------ | ------------------------------------------- | ------- |
| GET    | `/customers`       | List all customers                          | 200     |
| POST   | `/customers`       | Create a customer                           | 201     |
| PUT    | `/customers/{id}`  | Update a customer                           | 200     |
| DELETE | `/customers/{id}`  | Delete a customer                           | 204     |
| GET    | `/products`        | List products (optional `?category=`)       | 200     |
| POST   | `/products`        | Create a product                            | 201     |
| GET    | `/products/{id}`   | Get one product                             | 200     |
| PUT    | `/products/{id}`   | Update a product                            | 200     |
| DELETE | `/products/{id}`   | Delete a product                            | 204     |
| GET    | `/orders`          | List all orders                             | 200     |
| POST   | `/orders`          | Create an order (returns an `OrderSummary`) | 201     |

Errors always use the `ErrorResponse` format:

```json
{ "status": 404, "message": "Customer with id 999 not found" }
```

- **400** – invalid input (e.g. `fullName` shorter than 2 chars, bad email, `unitPrice <= 0`, `quantity < 1`)
- **404** – customer / product / route not found

### Seed Data

| Customer ID | Full Name  | Email               |
| ----------- | ---------- | ------------------- |
| 1           | Somchai S. | somchai@example.com |
| 2           | Malee P.   | malee@example.com   |

| Product ID | Name                | Category    | Unit Price |
| ---------- | ------------------- | ----------- | ---------- |
| 101        | Mechanical Keyboard | Peripherals | 2500       |
| 102        | Wireless Mouse      | Peripherals | 890        |
| 103        | USB-C Hub           | Accessories | 1290       |

## Test Cases

| TC    | Method & URL                                  | Request Body                                                 | Expected                          |
| ----- | --------------------------------------------- | ------------------------------------------------------------ | --------------------------------- |
| TC-01 | `GET /api-docs`                               | –                                                            | 200 – Swagger UI loads            |
| TC-02 | `GET /api/v1/customers`                       | –                                                            | 200 – list of customers           |
| TC-03 | `POST /api/v1/customers`                      | `{"fullName":"Narin K.","email":"narin@uni.ac.th"}`          | 201 – new customer created        |
| TC-04 | `PUT /api/v1/customers/1`                     | `{"fullName":"Somchai Updated","email":"somchai@uni.ac.th"}` | 200 – customer updated            |
| TC-05 | `GET /api/v1/products?category=Peripherals`   | –                                                            | 200 – only Peripherals products   |
| TC-06 | `POST /api/v1/products`                       | `{"name":"A","category":"Tech","unitPrice":-50}`             | 400 – invalid unitPrice           |
| TC-07 | `POST /api/v1/orders`                         | `{"customerId":1,"productId":101,"quantity":3}`              | 201 – `totalPrice` = 7500         |
| TC-08 | `POST /api/v1/orders`                         | `{"customerId":999,"productId":101,"quantity":2}`            | 404 – customer not found          |

## Screenshots

Screenshots are stored in the `screenshots/` folder.

### TC-01 – Swagger UI
![TC-01](screenshots/TC-01.png)

### TC-02 – GET customers
![TC-02](screenshots/TC-02.png)

### TC-03 – POST customer
![TC-03](screenshots/TC-03.png)

### TC-04 – PUT customer
![TC-04](screenshots/TC-04.png)

### TC-05 – GET products by category
![TC-05](screenshots/TC-05.png)

### TC-06 – POST invalid product
![TC-06](screenshots/TC-06.png)

### TC-07 – POST order
![TC-07](screenshots/TC-07.png)

### TC-08 – POST order with unknown customer
![TC-08](screenshots/TC-08.png)

## Swagger UI Try it out

TC-02 (`GET /customers`) run from Swagger UI with **Try it out**:

![Swagger UI Try it out – TC-02](screenshots/swagger-tc02.png)

TC-03 (`POST /customers`) run from Swagger UI with **Try it out**:

![Swagger UI Try it out – TC-03](screenshots/swagger-tc03.png)

TC-04 (`PUT /customers/1`) run from Swagger UI with **Try it out**:

![Swagger UI Try it out – TC-04](screenshots/swagger-tc04.png)

TC-05 (`GET /products?category=Peripherals`) run from Swagger UI with **Try it out**:

![Swagger UI Try it out – TC-05](screenshots/swagger-tc05.png)

TC-06 (`POST /products`) run from Swagger UI with **Try it out**:

![Swagger UI Try it out – TC-06](screenshots/swagger-tc06.png)

TC-07 (`POST /orders`) run from Swagger UI with **Try it out**:

![Swagger UI Try it out – TC-07](screenshots/swagger-tc07.png)

TC-08 (`POST /orders`) run from Swagger UI with **Try it out**:

![Swagger UI Try it out – TC-08](screenshots/swagger-tc08.png)
