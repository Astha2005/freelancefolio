# Architecture

```mermaid
flowchart LR
  Browser -->|HTTP/JSON| React[React Vite Frontend]
  React -->|REST API| Express[Express Backend]
  Express -->|Mongoose| MongoDB[(MongoDB)]
```

## Components

- React SPA: public, authentication, dashboard, profile, and project pages
- Express API: authentication, profile, projects, public portfolios
- MongoDB: users, portfolios, and projects
- JWT: bearer authentication
