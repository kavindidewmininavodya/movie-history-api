# Setup and Environment

## 1. Install dependencies

```bash
npm install
```

## 2. Create `.env`

Copy `.env.example` to `.env`, then fill real values.

Use the following variables:

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DB_NAME
JWT_SECRET=replace_with_strong_access_secret
JWT_REFRESH_SECRET=replace_with_strong_refresh_secret
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
PORT=5055
NODE_ENV=development
```

## 3. Prisma steps

```bash
npx prisma generate
npx prisma migrate dev
```

If you only need client regeneration:

```bash
npx prisma generate
```

## 4. Start the server

Development:

```bash
npm run dev
```

Production/local run:

```bash
npm run start
```

## 5. Verify startup logs

Expected logs:

- `DB connected via Prisma`
- `server running on PORT 5055`

## 6. Base URL

`http://localhost:5055`
