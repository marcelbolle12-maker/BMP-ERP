# BMP-ERP

A modular ERP backend skeleton built with Node.js, TypeScript, Express, and Prisma (PostgreSQL).

## Prerequisites
- Node.js 18+
- PostgreSQL database

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy the environment template and set values:
   ```bash
   cp .env.example .env
   # update DATABASE_URL and JWT_SECRET
   ```
3. Run migrations:
   ```bash
   npx prisma migrate dev --name init
   ```
4. Seed initial data (modules + admin user):
   ```bash
   npm run prisma:seed
   ```
   Admin credentials: `admin@example.com / admin123`
5. Start the development server:
   ```bash
   npm run dev
   ```

## Project Structure
- `src/app.ts` – Express app setup
- `src/server.ts` – server bootstrap
- `src/routes/` – route definitions per module
- `src/controllers/` – request handlers
- `src/services/` – business logic (FIFO, payroll, auth, sales)
- `src/middlewares/` – authentication, permissions, error handling
- `prisma/schema.prisma` – database schema
- `prisma/seed.ts` – seed script
- `web/` – React UI (Vite + TypeScript) that consumes the API

## Example Requests

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123"}'
```

### Create a sale (inventory will be deducted via FIFO)
```bash
curl -X POST http://localhost:3000/api/sales \
  -H "Authorization: Bearer <JWT_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "date":"2024-01-01",
    "channel":"WEB",
    "items":[{"productId":"<productId>","quantity":1,"unitPrice":100}]
  }'
```

## Frontend (UI)
- Located in `web/` (React + Vite, no external fonts).
- Configure API base (optional): create `web/.env` with `VITE_API_BASE=http://localhost:3000/api`.
- Install & run UI:
  ```bash
  cd web
  npm install
  npm run dev
  ```
- The UI provides:
  - Login screen (uses seeded admin credentials)
  - Overview dashboard with live counts from API
  - Navigation for Employees, Products, Inventory (FIFO), Sales, Payroll, Costs (read-only listings driven by API data)

## Notes
- All non-auth routes require JWT authentication.
- Module-level permissions are enforced via the `requireModule` middleware.
- Business logic stubs (tax calculation, payroll, exports) are in place for future refinement.
