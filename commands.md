# Project Commands

## Backend

From `backend/`:

- Install dependencies
  ```bash
  npm install
  ```

- Run the API in development mode
  ```bash
  npm run dev
  ```

- Start the API in production mode
  ```bash
  npm start
  ```

- Run Prisma migrations
  ```bash
  npm run db:migrate
  ```

- Seed the local database
  ```bash
  npm run seed
  ```

- Open Prisma Studio
  ```bash
  npm run db:studio
  ```

- Run Phase 2 backend API tests
  ```bash
  npm test
  ```

### Backend environment

- Copy `backend/.env.example` to `backend/.env`
- Ensure PostgreSQL is running locally on port `5432`
- Example `DATABASE_URL`:
  ```bash
  DATABASE_URL="postgresql://riad_user:riad_pass@localhost:5432/riad_db?schema=public"
  ```

## Frontend

From `frontend/`:

- Install dependencies
  ```bash
  npm install
  ```

- Run the Next.js app in development mode
  ```bash
  npm run dev
  ```

- Build the frontend
  ```bash
  npm run build
  ```

- Start the production build
  ```bash
  npm run start
  ```

### Frontend environment

- Copy `frontend/.env.example` to `frontend/.env` if needed
- Default backend URL:
  ```bash
  NEXT_PUBLIC_BACKEND_URL=http://localhost:4000
  ```

## Recommended workflow

1. Start local PostgreSQL on port `5432`.
2. `cd backend && npm install`
3. `cp .env.example .env` (backend)
4. `npm run db:migrate`
5. `npm run seed`
6. `cd ../frontend && npm install`
7. `npm run dev`
8. Open the frontend in the browser and verify the backend is available at `http://localhost:4000`.
