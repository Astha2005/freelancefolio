# Security

- Passwords are hashed with bcrypt at cost 12.
- JWT bearer tokens expire after seven days.
- Private routes verify token and user ownership.
- Profile and project updates only target the authenticated user.
- Helmet sets security response headers.
- CORS is restricted by `CLIENT_URL`.
- Authentication routes have rate limiting.
- Mongoose validation and server-side express validation are enabled.
- `.env` files are excluded from Git; `.env.example` files document required variables.
