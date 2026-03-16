# fuego-api

REST API for the Fuego restaurant ordering system. Built with Express, Prisma, and MongoDB.

## Stack

| Technology | Version | Purpose |
|---|---|---|
| Node.js | 20+ | Runtime |
| Express | 5.x | HTTP framework |
| Prisma | 5.x | ORM / MongoDB client |
| MongoDB | 7.0 | Database |
| TypeScript | 5.x | Language |
| serverless-http | 4.x | Lambda adapter |

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with hot reload (port 3001) |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run compiled build |
| `npm run seed` | Seed products and pricing config into MongoDB |
| `npm test` | Run unit + integration tests against `fuego-test` database |
| `npm run start:offline` | Run via Serverless Framework offline |
| `npm run prisma:studio` | Open Prisma Studio (visual DB browser) |

## Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

| Variable | Description | Default |
|---|---|---|
| `DATABASE_URL` | MongoDB connection string | `mongodb://localhost:27017/fuego?replicaSet=rs0&directConnection=true` |
| `PORT` | HTTP server port | `3001` |
| `NODE_ENV` | Environment | `development` |

## API Endpoints

Base URL: `http://localhost:3001/api`

### Products

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/products` | List all available products |
| `GET` | `/products/:id` | Get product by ID |

### Orders

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/orders` | Create a new order (returns existing DRAFT if one exists) |
| `GET` | `/orders/:id` | Get order by ID |
| `POST` | `/orders/:id/items` | Add item to order |
| `PUT` | `/orders/:id/items/:itemIndex` | Update item in order |
| `DELETE` | `/orders/:id/items/:itemIndex` | Remove item from order |
| `POST` | `/orders/:id/place` | Place order — requires `Idempotency-Key` header |
| `GET` | `/orders/:id/timeline` | Get order event timeline (paginated) |

### Place Order — Idempotency

The `POST /orders/:id/place` endpoint requires an `Idempotency-Key` header:

```
Idempotency-Key: <uuid>
```

Sending the same key twice returns the same order without creating duplicates. This prevents double-charges if a request is retried.

### Timeline Pagination

```
GET /orders/:id/timeline?page=1&pageSize=10
```

- Default: `page=1`, `pageSize=10`
- Maximum `pageSize`: 50

## Order Event Types

| Type | Triggered when |
|---|---|
| `ORDER_CREATED` | A new order is created |
| `CART_ITEM_ADDED` | An item is added to the cart |
| `CART_ITEM_UPDATED` | An item is modified |
| `CART_ITEM_REMOVED` | An item is removed |
| `PRICING_CALCULATED` | Totals are recalculated after any cart change |
| `ORDER_PLACED` | Order is confirmed |
| `ORDER_STATUS_CHANGED` | Order status transitions (e.g. DRAFT → PLACED) |
| `VALIDATION_FAILED` | A business rule validation fails |

## Project Structure

```
src/
├── app.ts              → Express app setup (no server listen)
├── index.ts            → Local server entry point
├── handler.ts          → Serverless Lambda handler
├── router.ts           → Main API router
├── features/
│   ├── orders/
│   │   ├── orders.controller.ts
│   │   ├── orders.router.ts
│   │   └── orders.service.ts
│   └── products/
│       ├── products.controller.ts
│       ├── products.router.ts
│       └── products.service.ts
├── lib/
│   └── prisma.ts       → Prisma client singleton
└── __tests__/
    ├── pricing.test.ts → Unit tests — price calculation
    └── orders.test.ts  → Integration tests — order lifecycle
```
