# FreelanceFolio
## Technical Project Report

**Project title:** FreelanceFolio — Freelancer Portfolio Builder  
**Author/team:** [Enter author or team name]  
**Institution:** [Enter institution name]  
**Date:** November 29, 2026

---

## Abstract

1. **What:** FreelanceFolio is a full-stack web application that helps freelancers create, manage, and publish a shareable professional portfolio.
2. **Why:** It addresses the effort and technical knowledge often required to maintain a personal portfolio website.
3. **How:** It combines a React and Vite frontend, an Express and Node.js API, MongoDB persistence through Mongoose, and JSON Web Token (JWT) authentication.
4. **Feature/finding:** Implemented capabilities include account registration and login, profile and project management, portfolio publishing, and public pages at `/u/:username`; the application also includes responsive layouts and deployment configuration.
5. **Result:** Project documentation records successful build and API smoke checks, but no live-deployment evidence or usage measurements are included, so the result is a functional project baseline rather than a quantified production outcome.

## Introduction

Freelancers often need a professional online presence to present their skills and work to prospective clients. Creating and maintaining a website from scratch can require design and programming skills, while scattered project links make it harder to communicate a coherent professional identity.

FreelanceFolio addresses this problem by providing an application where a freelancer can create an account, maintain a profile, manage project details, and publish a public portfolio under a username-based URL. Visitors can view a published portfolio without signing in.

### Objectives

- Provide registration and login for portfolio owners.
- Allow an authenticated owner to update their profile and manage their projects.
- Allow an owner to publish or unpublish a portfolio.
- Provide public access to portfolios only when they are published.
- Deliver a responsive browser-based interface backed by persistent storage.

The scope of this report is the repository's implemented application and its deployment configuration. It does not claim that a production service is currently live or that user outcomes have been measured.

## Methodology

The repository describes its development approach as iterative and incremental. This report follows that documented approach and examines the requirements documents, application source, data models, and deployment configuration to distinguish implemented behavior from planned or unverified behavior.

The application is divided into a browser frontend and a server-side API:

1. **Requirements and design:** The product requirements and software requirements specify registration, authentication, profile management, project CRUD (create, read, update, and delete), publishing, public retrieval, and responsive interfaces.
2. **Data and API implementation:** The backend uses Express routes and Mongoose models to store users, portfolios, and projects in MongoDB. Authenticated routes use JWT bearer tokens, and resource queries are scoped to the signed-in user.
3. **Interface implementation:** The React single-page application provides landing, authentication, dashboard, profile, project-management, and public portfolio views. React Router handles client-side navigation, and the frontend calls the API using `fetch`.
4. **Deployment preparation:** Netlify configuration describes the frontend build and SPA fallback; a Render blueprint describes the Node.js API service and its required environment variables.
5. **Verification basis:** The repository README records frontend build, backend syntax, database connection, and API smoke checks as passed. No automated test files are tracked in the repository, and no deployment URL or production usage results are supplied.

## Findings / Body

### 1. System architecture

FreelanceFolio follows a client-server architecture. The React frontend sends HTTP requests with JSON data to an Express API. The API reads and writes MongoDB documents through Mongoose. JWTs are issued at registration or login and are sent as bearer tokens for protected API requests.

The codebase separates the `frontend` and `backend` applications. Within the backend, models define stored data and middleware handles authentication, missing routes, and errors. The frontend separates authentication state and API communication into dedicated modules, while its application routes render the different user experiences.

### 2. Implemented functionality

| Area | Implemented behavior |
|---|---|
| Account access | Registration and login; authenticated session lookup; logout by removing the locally stored token |
| Profile | Read and update portfolio identity, headline, bio, location, skills, contact details, social links, and publishing status |
| Projects | Create, list, read, update, and delete projects belonging to the authenticated user |
| Publishing | Publish or unpublish a portfolio and retrieve a public portfolio by username when published |
| Dashboard | Show profile completion, project count, publishing status, recent projects, and a public link when available |
| Public pages | Display portfolio identity, skills, selected projects, contact information, and available social links |
| Responsive interface | Shared responsive styling and layouts for the landing, account, dashboard, management, and public pages |

The project model stores a title, description, technologies, and optional live-project and GitHub URLs. Portfolio data includes a profile-image URL and education and experience fields in the schema. However, the current profile editor does not expose controls for editing the profile-image URL, education, or experience. The project schema does not contain a project-image field, even though the landing-page feature copy refers to project images.

### 3. Data and API

The MongoDB design uses three collections:

- **Users:** name, unique email, password hash, and timestamps.
- **Portfolios:** user reference, unique username, profile details, skills, education, experience, contact and social links, publication status, and timestamps.
- **Projects:** owner reference, title, description, technologies, project URLs, and timestamps.

The API includes routes for registration and login (`/api/auth`), profile management (`/api/profile`), project management (`/api/projects`), and portfolio retrieval (`/api/portfolio`). The `/api/health` route provides a basic service health response. Private routes require authentication; public portfolio retrieval filters for published portfolios and returns a not-found response otherwise.

### 4. Security and validation

The implementation hashes passwords with bcryptjs using a work factor of 12 and signs JWTs that expire after seven days. Authentication middleware validates bearer tokens and loads the associated user. Project lookups and updates include the authenticated user's ID, and profile updates operate on that user's portfolio.

The server also configures Helmet, restricts CORS to configured origins plus local development origins, applies rate limiting to authentication routes, limits JSON request bodies, and validates selected registration and project inputs. Mongoose schema constraints provide additional data validation. The frontend stores the JWT in `localStorage`; this is an implementation detail to consider when assessing browser-side token exposure. These controls describe the code, not the result of an independent security audit.

### 5. Verification and deployment status

The README reports successful frontend production-build, backend syntax, MongoDB connection, health endpoint, frontend HTTP, and API smoke checks covering registration, login, profile update and publishing, project creation, and public portfolio retrieval. These are repository-reported results; this report did not independently repeat those checks. The backend package defines a Node test command, but no checked-in test files are present.

Deployment configuration is prepared for Netlify and Render, with MongoDB Atlas intended for production storage. The deployment guide explains the environment variables and deployment sequence. However, the feature-status document marks cloud deployment as incomplete. The repository therefore supports a conclusion of **deployment readiness/configuration present**, not **confirmed live production deployment**.

### 6. Limitations and opportunities for further work

- Add automated backend and frontend tests and document repeatable test results.
- Provide editing controls for profile image, education, and experience fields already represented in the portfolio schema.
- Align project-image claims in the interface with the project data model, either by adding image support or revising the feature copy.
- Complete and record a production deployment, including a public URL and deployment verification.
- Evaluate usability, accessibility, and responsive behavior across the viewport sizes listed in the testing documentation.
- Consider browser-side token-storage risks and document any additional mitigations as part of a security review.
- Collect real usage and performance data before making claims about adoption or measurable user benefit.

## Conclusion

FreelanceFolio implements the core workflow of a freelancer portfolio builder: account access, private profile and project management, portfolio publication, and public viewing by username. Its React/Vite frontend, Express API, MongoDB data layer, and JWT-based access model form a coherent full-stack baseline, with deployment configuration and basic security controls included.

The repository documentation reports successful local build and smoke checks, but does not establish a live deployment, broad automated test coverage, or measured user outcomes. Several schema fields also lack editing controls, and project-image support is not represented in the project model. The next steps are to close these implementation gaps, add repeatable tests, and verify a production deployment before evaluating the application with users.

## References

1. FreelanceFolio project overview and local setup. [README.md](README.md).
2. Product goal and acceptance criteria. [PRD.md](PRD.md).
3. Functional and non-functional requirements. [SRS.md](SRS.md).
4. Architecture, components, and data flow. [ARCHITECTURE.md](ARCHITECTURE.md).
5. API routes. [API.md](API.md).
6. Collections and stored fields. [DATABASE.md](DATABASE.md).
7. Security controls documented for the project. [SECURITY.md](SECURITY.md).
8. Documented verification checks. [TESTING.md](TESTING.md).
9. Deployment configuration and instructions. [DEPLOYMENT.md](DEPLOYMENT.md), [netlify.toml](netlify.toml), and [render.yaml](render.yaml).
10. Backend routes and middleware. [backend/src/server.js](backend/src/server.js), [backend/src/middleware/auth.js](backend/src/middleware/auth.js), and [backend/src/middleware/error.js](backend/src/middleware/error.js).
11. MongoDB schemas. [backend/src/models/User.js](backend/src/models/User.js), [backend/src/models/Portfolio.js](backend/src/models/Portfolio.js), and [backend/src/models/Project.js](backend/src/models/Project.js).
12. Frontend application, authentication, and API client. [frontend/src/App.jsx](frontend/src/App.jsx), [frontend/src/AuthContext.jsx](frontend/src/AuthContext.jsx), and [frontend/src/api.js](frontend/src/api.js).
