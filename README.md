# Backend API Documentation

This project is a Node.js + Express + Prisma backend for:

- User authentication (register, login, refresh, logout, me)
- Movie creation and listing
- PostgreSQL database access through Prisma

## Stack

- Node.js (ES modules)
- Express
- Prisma + PostgreSQL
- JWT (access + refresh token)
- Zod request validation
- Express rate limiting

## Scripts

- `npm run dev` -> start with nodemon
- `npm run start` -> start server

## Docs Index

- [Setup and Environment](docs/SETUP.md)
- [API Reference](docs/API_REFERENCE.md)
- [A to Z Testing Guide](docs/TESTING_A_TO_Z.md)
- [Troubleshooting](docs/TROUBLESHOOTING.md)

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env` and set real values.

3. Generate Prisma client and run migrations:

```bash
npx prisma generate
npx prisma migrate dev
```

4. Start the API:

```bash
npm run dev
```

Server default URL: `http://localhost:5055`

## Public Repo Safety

- `.env` is ignored by git and should never be committed.
- Use `.env.example` for shared variable names only.
- Never put real secrets in docs, code, or commit history.
- If secrets were ever committed, rotate them immediately.
