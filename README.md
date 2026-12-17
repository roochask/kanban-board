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

### Planned
- React + TypeScript (Frontend)
- Google OAuth
- Refresh Tokens
- Rate Limiting
- Real-time updates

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