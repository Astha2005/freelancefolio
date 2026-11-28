# FreelanceFolio

FreelanceFolio is a MERN freelancer portfolio builder for creating a professional profile, managing projects, publishing a portfolio, and sharing a public `/u/:username` page.

## Run locally

Requirements: Node.js 20+, npm, and MongoDB.

```powershell
cd "D:\Portfolio builder"

cd backend
Copy-Item .env.example .env
npm install
npm run dev

# In a second terminal
cd "D:\Portfolio builder\frontend"
Copy-Item .env.example .env
npm install
npm run dev
```

Open `http://localhost:5173`. The API runs at `http://localhost:5000`.

## Key features

- Secure registration and login
- JWT-protected dashboard
- Profile and public username management
- Project create, edit, and delete
- Portfolio publishing and public portfolio pages
- Responsive desktop and mobile interface

## Verification

- Frontend production build: passed
- Backend syntax check: passed
- MongoDB connection: passed
- API smoke test: passed for registration, login, profile, project creation, publishing, and public retrieval
