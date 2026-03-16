# Fuego App

Restaurant ordering system with full order lifecycle tracking. Customers can browse a menu, customize products, manage a cart, and place orders. Every action is recorded as an immutable event in an Order Timeline (audit trail).

## Architecture

```
fuego-app/
├── fuego-api/   → REST API  (Express + Prisma + MongoDB)
└── fuego-web/   → Frontend  (Next.js 15 + React 19)
```

## Prerequisites

- **Node.js** v20+ (tested on v20.19.0) — [Download](https://nodejs.org)
- **npm** v10+
- **MongoDB Community Server 7.0** running locally on port `27017` — [Download](https://www.mongodb.com/try/download/community)

> No Docker required. MongoDB must be installed and running as a native service.

## Ports

| Service   | Port  | URL                       |
|-----------|-------|---------------------------|
| fuego-api | 3001  | http://localhost:3001     |
| fuego-web | 3000  | http://localhost:3000     |
| MongoDB   | 27017 | mongodb://localhost:27017 |

---

## MongoDB Configuration (one-time setup)

Prisma requires MongoDB to run as a **replica set** to support transactions. This must be configured once before running the project.

### 1. Edit `mongod.cfg` as Administrator

Open `C:\Program Files\MongoDB\Server\7.0\bin\mongod.cfg` with administrator privileges and add at the end:

```yaml
replication:
    replSetName: "rs0"
```

### 2. Restart the MongoDB service

```bash
net stop MongoDB
net start MongoDB
```

### 3. Initialize the replica set (run once in mongosh)

```js
rs.initiate()
```

You should see `{ ok: 1 }`. MongoDB is now ready.

---

## Environment Setup

**fuego-api:**
```bash
cp fuego-api/.env.example fuego-api/.env
```

Variables (defaults work for local development):

| Variable       | Default                                        | Required |
|----------------|------------------------------------------------|----------|
| `DATABASE_URL` | `mongodb://localhost:27017/fuego?replicaSet=rs0&directConnection=true` | ✅ |
| `PORT`         | `3001`                                         | ✅ |
| `NODE_ENV`     | `development`                                  | optional |

**fuego-web:**
```bash
touch fuego-web/.env.local
```
No environment variables required for local development. The frontend proxies API calls to `localhost:3001` via Next.js rewrites.

---

## How to Run Locally

> Start services in this order: **MongoDB → API → Frontend**

### 1. Verify MongoDB is running

```bash
net start MongoDB
```

### 2. Start the API

```bash
cd fuego-api
npm install
npm run seed
npm run dev
```

API available at http://localhost:3001

### 3. Start the Frontend

Open a new terminal:

```bash
cd fuego-web
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

---

## How to Test

Tests run against a separate `fuego-test` database — your development data is not affected.

```bash
cd fuego-api
npm test
```

Expected output: **18 tests passing** across 2 suites:
- `pricing.test.ts` — unit tests for price calculation logic
- `orders.test.ts` — integration tests for the full order lifecycle

---

## Seed / Sample Data

The seed script populates:
- **13 products** across 6 categories (Tacos, Nachos, Tostadas, Enchiladas, Burritos, Quesadillas)
- **Pricing config** — tax rate: 10%, service fee: $2.50

```bash
cd fuego-api
npm run seed
```

> Re-running the seed deletes and recreates all products. Orders and events are not affected.

---

## Serverless

A `serverless.yml` is included in `fuego-api/` to satisfy the serverless deployment requirement. The handler wraps the Express app via `serverless-http` and is deployable to AWS Lambda.

> The default local workflow uses Express directly (`npm run dev`) to avoid compatibility issues between Serverless Framework v3 and Node.js 20+. To attempt serverless offline: `npm run start:offline` inside `fuego-api/`.
