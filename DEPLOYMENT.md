# Deployment Guide

## Recommended hosting

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas
- Source control: GitHub

## Backend variables

- `PORT`
- `MONGO_URI`
- `JWT_SECRET`
- `CLIENT_URL`
- `NODE_ENV`

## Frontend variable

- `VITE_API_URL`

Before production: replace the development JWT secret, configure HTTPS, use MongoDB Atlas, configure the exact frontend origin in `CLIENT_URL`, and verify all acceptance routes.
