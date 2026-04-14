# API Reference

Base URL: `http://localhost:5055`

## Auth Endpoints

### POST `/auth/register`

Create a new user account.

Request body:

```json
{
  "name": "Kavin",
  "email": "kavindi@gmail.com",
  "password": "123456"
}
```

Success: `201`

### POST `/auth/login`

Login with email and password.

Request body:

```json
{
  "email": "kavindi@gmail.com",
  "password": "123456"
}
```

Success: `200`

### GET `/auth/me`

Get current user from access token.

Headers:

- `Authorization: Bearer <accessToken>`

Success: `200`

### POST `/auth/refresh`

Refresh access using refresh token.

Request body:

```json
{
  "refreshToken": "<refreshToken>"
}
```

Success: `200`

Error examples:

- `401` -> `{"message":"invalid or expired refresh token"}`
- `401` -> `{"message":"refresh token revoked"}`

### POST `/auth/logout`

Revoke refresh token.

Request body:

```json
{
  "refreshToken": "<refreshToken>"
}
```

Success: `200`

## Movie Endpoints

### GET `/movies`

Get all movies.

Success: `200`

### POST `/movies`

Create a movie (requires auth).

Headers:

- `Authorization: Bearer <accessToken>`
- `Content-Type: application/json`

Request body:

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

Success: `201`

## Notes

- `GET /auth` is not a valid endpoint and returns route not found.
- Password must be at least 6 characters.
- `releaseYear` must be a number.
- Protected endpoints require `Bearer` token format.
