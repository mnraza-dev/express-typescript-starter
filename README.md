# Express TypeScript Starter

A reusable backend starter template built with Node.js, Express, TypeScript, and Bun. Designed to help you start new backend projects with a consistent, modular, and maintainable architecture.

## Tech Stack

- Node.js
- Express.js
- TypeScript
- Bun
- PostgreSQL
- Drizzle ORM
- Zod
- Pino Logger
- Helmet
- CORS
- Vitest

## Project Structure

```text
src/
├── app/
│   ├── app.ts
│   ├── server.ts
│   ├── routes.ts
│   └── bootstrap.ts
│
├── modules/
│   ├── auth/
│   ├── users/
│   └── health/
│
├── shared/
│   ├── middleware/
│   ├── errors/
│   ├── logger/
│   ├── utils/
│   ├── types/
│   └── constants/
│
├── config/
│   ├── env.ts
│   ├── database.ts
│   └── cors.ts
│
└── infrastructure/
    ├── database/
    ├── cache/
    └── storage/

tests/
├── unit/
├── integration/
└── e2e/

docs/
scripts/
```

## Getting Started

### 1. Use This Template

Click **Use this template → Create a new repository** on GitHub.

Or clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/express-typescript-starter.git my-backend
cd my-backend
```

### 2. Install Dependencies

```bash
bun install
```

### 3. Configure Environment Variables

```bash
cp .env.example .env
```

Update the environment variables according to your project.

### 4. Start Development Server

```bash
bun run dev
```

API runs at:

```text
http://localhost:4000
```

Health check:

```text
GET /api/v1/health
```

## Available Scripts

| Command | Description |
|---|---|
| `bun run dev` | Start development server |
| `bun run build` | Build TypeScript |
| `bun run start` | Start production server |
| `bun run typecheck` | Check TypeScript types |
| `bun run test` | Run tests |
| `bun run test:watch` | Run tests in watch mode |
| `bun run db:generate` | Generate database migrations |
| `bun run db:migrate` | Run database migrations |
| `bun run db:studio` | Open Drizzle Studio |

## Architecture Principles

- Feature-based modular structure.
- Separation of application setup and server startup.
- Controller, service, and repository responsibilities.
- Centralized environment configuration.
- Shared middleware and error handling.
- Database access through Drizzle ORM.
- Schema validation with Zod.
- Structured logging with Pino.

## Creating a New Module

Create a module inside `src/modules/`.

Example:

```text
src/modules/products/
├── products.routes.ts
├── products.controller.ts
├── products.service.ts
├── products.repository.ts
├── products.validation.ts
├── products.types.ts
└── index.ts
```

Register its routes in `src/app/routes.ts`.

## Customization Checklist

When starting a new project:

- [ ] Update project name and description in `package.json`.
- [ ] Configure `.env`.
- [ ] Configure database connection.
- [ ] Define database schemas and migrations.
- [ ] Add required feature modules.
- [ ] Configure CORS origins.
- [ ] Update README for the actual project.

## License

MIT