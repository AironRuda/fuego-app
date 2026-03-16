# fuego-web

Frontend for the Fuego restaurant ordering system. Built with Next.js 15, React 19, and Tailwind CSS.

## Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 15.x | React framework (App Router) |
| React | 19.x | UI library |
| TypeScript | 5.x | Language |
| Tailwind CSS | 4.x | Styling |
| Zustand | 5.x | Client state management |
| TanStack Query | 5.x | Server state / data fetching |

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server (port 3000) |
| `npm run build` | Build for production |
| `npm start` | Run production build |
| `npm run lint` | Run ESLint |

## Environment Variables

Create `.env.local` in this directory:

```bash
touch .env.local
```

No variables are required for local development. API calls are proxied to `http://localhost:3001` via Next.js rewrites configured in `next.config.ts`.

## Architecture

The project follows **Clean Architecture** with domain-driven structure:

```
src/
├── app/                        → Next.js App Router pages
│   ├── page.tsx                → Home — product listing
│   ├── products/[id]/page.tsx  → Product detail + customization
│   ├── cart/page.tsx           → Cart review + order summary
│   └── order/[id]/page.tsx     → Order timeline (audit trail)
├── feature/
│   ├── products/
│   │   ├── domain/             → Models, interfaces, use cases
│   │   ├── infrastructure/     → API calls (PrismaProductRepository)
│   │   └── presentation/       → Hooks, stores, UI components
│   └── cart/
│       ├── domain/             → Models, interfaces, use cases
│       ├── infrastructure/     → API calls (PrismaCartRepository)
│       └── presentation/       → Hooks, stores, UI components
└── providers/
    └── QueryProvider.tsx       → TanStack Query setup
```

## Key Features

- **Menu browsing** with category filtering
- **Product customization** — protein (required), toppings, salsas
- **Cart management** — add, edit, and remove items
- **Server-side pricing** — subtotal, tax (10%), service fee displayed in real time
- **Place order** with idempotency key sent in `Idempotency-Key` header
- **Order Timeline** — paginated audit trail of all order events
