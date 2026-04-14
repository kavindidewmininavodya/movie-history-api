# A to Z Testing Guide

This is the full end-to-end test flow.

## A. Start prerequisites

1. Run:

```bash
npm install
npx prisma generate
npx prisma migrate dev
npm run dev
```

2. Confirm server logs:

- `DB connected via Prisma`
- `server running on PORT 5055`

## B. Register

POST `http://localhost:5055/auth/register`

```json
{
  "name": "Kavin",
  "email": "kavindi@gmail.com",
  "password": "123456"
}
```

Save:

- `accessToken`
- `refreshToken`

If email already exists, continue with login.

## C. Login

POST `http://localhost:5055/auth/login`

```json
{
  "email": "kavindi@gmail.com",
  "password": "123456"
}
```

Save returned:

- `accessToken`
- `refreshToken`

## D. Get profile (`/auth/me`)

GET `http://localhost:5055/auth/me`

Header:

- `Authorization: Bearer <accessToken>`

Expected: `200`

## E. Add movie

POST `http://localhost:5055/movies`

Headers:

- `Authorization: Bearer <accessToken>`
- `Content-Type: application/json`

Body:

```json
{
  "title": "Inception",
  "overview": "A mind-bending thriller",
  "releaseYear": 2010,
  "genres": ["Sci-Fi", "Action"],
  "runtime": 148,
  "posterUrl": "https://example.com/poster.jpg"
}
```

Expected: `201`

## F. List movies

GET `http://localhost:5055/movies`

Expected: `200` and created movie appears in `movies` array.

## G. Refresh access token

POST `http://localhost:5055/auth/refresh`

```json
{
  "refreshToken": "<refreshToken>"
}
```

Expected: `200` with new tokens.

## H. Logout

POST `http://localhost:5055/auth/logout`

```json
{
  "refreshToken": "<refreshToken>"
}
```

Expected: `200` with `logged out`.

## I. Confirm old refresh token is invalid

POST `http://localhost:5055/auth/refresh`

```json
{
  "refreshToken": "SAME_OLD_REFRESH_TOKEN"
}
```

Expected: `401` with:

```json
{
  "message": "invalid or expired refresh token"
}
```

or

```json
{
  "message": "refresh token revoked"
}
```

## J. Common mistakes

- Calling `GET /auth` instead of specific auth routes.
- Missing `Bearer` prefix in Authorization header.
- Using password shorter than 6 chars.
- Sending malformed JSON.
- Sending `releaseYear` as string instead of number.
