# API Documentation

## Authentication

| Method | Route | Auth |
|---|---|---|
| POST | `/api/auth/register` | No |
| POST | `/api/auth/login` | No |
| GET | `/api/auth/me` | Yes |

## Profile

| Method | Route | Auth |
|---|---|---|
| GET | `/api/profile` | Yes |
| PUT | `/api/profile` | Yes |
| GET | `/api/portfolio/me` | Yes |
| GET | `/api/portfolio/:username` | Public when published |

## Projects

| Method | Route | Auth |
|---|---|---|
| GET | `/api/projects` | Yes |
| POST | `/api/projects` | Yes |
| GET | `/api/projects/:id` | Yes |
| PUT | `/api/projects/:id` | Yes |
| DELETE | `/api/projects/:id` | Yes |
