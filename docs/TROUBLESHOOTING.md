# Troubleshooting

## `Route not found: GET /auth`

Cause:

- `GET /auth` endpoint does not exist.

Fix:

- Use one of:
  - `POST /auth/register`
  - `POST /auth/login`
  - `POST /auth/refresh`
  - `POST /auth/logout`
  - `GET /auth/me`

## `invalid or expired refresh token`

Cause:

- Fake token, expired token, or token signed with different secret.

Fix:

- Use the latest refresh token returned by register/login/refresh.

## `refresh token revoked`

Cause:

- Token was already used in logout flow.

Fix:

- Login again to get a new refresh token.

## Server not starting

Checklist:

1. `.env` has valid `DATABASE_URL`.
2. Run `npx prisma generate`.
3. Run migrations with `npx prisma migrate dev`.
4. Check if port 5055 is already in use.

## Prisma client constructor adapter error

Message:

- Using engine type `client` requires either `adapter` or `accelerateUrl`.

Fix:

- Keep `@prisma/adapter-pg` and `pg` installed.
- Ensure Prisma client is initialized with adapter in DB config.

## JSON body parse issues

Cause:

- Invalid JSON format (for example extra trailing `]`).

Fix:

- Validate JSON syntax before sending request.
