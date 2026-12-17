# Kanban Board

A full-stack Kanban-style task management application built with a modern Turborepo monorepo structure.

> **Status**: Backend is functional. Frontend is under development.

## Tech Stack

### Backend
- **Runtime**: Bun
- **Framework**: Express.js + TypeScript
- **Database**: PostgreSQL + Prisma ORM
- **Validation**: Zod
- **Auth**: JWT (Email / Password)

### Monorepo
- Turborepo
- Shared `packages/db` for Prisma schema & client

## Project Structure

```bash
kanban-board/
├── apps/
│   └── backend/                 # Express API
│       ├── modules/             # Feature modules
│       │   ├── auth/
│       │   ├── board/
│       │   ├── organization/
│       │   ├── list/
│       │   └── card/
│       ├── middleware/          # Auth, validation, error handling
│       └── lib/                 # Shared utilities (jwt, password, errors)
├── packages/
│   └── db/                      # Prisma schema + client
└── turbo.json

## Features
 
### Backend
 
- [x] User authentication (signup / login with JWT)
- [x] Organizations and organization members
- [x] Boards and board members (with roles)
- [x] Lists and cards
- [x] Labels, checklists, comments and attachments (schema ready)
- [x] Modular architecture (Routes → Controller → Service → Schema)
- [x] Request validation with Zod (body, params and query)
- [x] Auth middleware plus board and organization membership guards
- [x] Centralized error handling
 
### Coming Soon
 
- [ ] Google OAuth
- [ ] Access and refresh tokens with rotation
- [ ] Rate limiting
- [ ] Frontend (React)
- [ ] Real-time updates (WebSockets)
 
## Project Structure
 
```
kanban-board/
├── apps/
│   └── backend/
│       ├── lib/
│       ├── middleware/
│       │   ├── auth.middleware.ts
│       │   ├── error.middleware.ts
│       │   ├── requireBoardMember.middleware.ts
│       │   ├── requireOrgMember.middleware.ts
│       │   └── validate.middleware.ts
│       └── modules/
│           ├── auth/
│           ├── board/
│           ├── card/
│           └── list/
├── packages/
│   └── db/              # Shared Prisma schema and client
├── turbo.json
└── package.json
```
 
## Getting Started
 
### Prerequisites
 
- [Bun](https://bun.sh/)
- [PostgreSQL](https://www.postgresql.org/)
 
### 1. Clone the repository
 
```bash
git clone https://github.com/roochask/kanban-board.git
cd kanban-board
```
 
### 2. Install dependencies
 
```bash
bun install
```
 
### 3. Set up environment variables
 
Create a `.env` file inside both `packages/db` and `apps/backend`:
 
```env
DATABASE_URL="postgresql://user:password@localhost:5432/kanban"
JWT_SECRET="your-super-secret-key"
```
 
> Use a long, random value for `JWT_SECRET`. Never commit `.env` files.
 
### 4. Set up the database
 
```bash
cd packages/db
bunx prisma migrate dev
bunx prisma generate
```
 
### 5. Run the backend
 
```bash
cd apps/backend
bun run index.ts
```
 
The server starts at `http://localhost:3000`.
Health check: `GET /health`
 
## API Overview
 
| Module | Base Path | Description |
| --- | --- | --- |
| Auth | `/api/auth` | Signup, login, current user |
| Organizations | `/api/organizations` | Create and manage organizations |
| Boards | `/api/boards` | Create and manage boards |
| Lists | `/api/lists` | Manage lists inside boards |
| Cards | `/api/cards` | Manage cards inside lists |
 
## Architecture Notes
 
- **Modular design:** each feature has its own controller, service, schema and routes, so modules stay small and easy to test.
- **Middleware:**
  - `auth.middleware`: protects routes by verifying the JWT
  - `requireOrgMember` / `requireBoardMember`: role-based access guards
  - `validate.middleware`: Zod validation for body, params and query
  - `error.middleware`: centralized error handling with a consistent response shape
- **Shared database package:** Prisma lives in `packages/db`, so any app in the monorepo can reuse the same client and types.
 
## Roadmap
 
- [ ] Complete the remaining backend endpoints
- [ ] Refresh tokens and Google OAuth
- [ ] Invite members by email
- [ ] Rate limiting and security hardening
- [ ] Tests (unit and integration)
- [ ] API documentation (Swagger / OpenAPI)
- [ ] Docker setup (`docker compose up`)
- [ ] React frontend with drag and drop
- [ ] Real-time collaboration
- [ ] Deployment (backend on Railway, frontend on Vercel)
 
## License
 
This project is for learning and portfolio purposes.