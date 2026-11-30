# Render Deployment Guide

The frontend and Express API are both deployed on Render using the [Render Blueprint](render.yaml). Production MongoDB must use MongoDB Atlas; the local `127.0.0.1` database is not accessible to Render.

## 1. Prepare MongoDB Atlas

1. Create a MongoDB Atlas project and cluster.
2. Create a database user and save its password securely.
3. Configure Atlas Network Access to allow connections from Render. Restrict access when possible.
4. Copy the Atlas connection string and replace the username, password, and database name. Do not commit this URI.

## 2. Deploy on Render

1. Push the latest repository changes to GitHub.
2. In Render, choose **New → Blueprint** and connect `Astha2005/freelancefolio`.
3. Render reads `render.yaml` and creates the `freelancefolio-api` web service and `freelancefolio` static site.
4. Set the Blueprint's unsynced variables:
   - `MONGO_URI`: the MongoDB Atlas connection string.
   - `CLIENT_URL`: the exact HTTPS origin of the Render static site, with no trailing slash.
   - `VITE_API_URL`: the API's public HTTPS URL, with no trailing slash.
5. Deploy both services. If you update `VITE_API_URL`, redeploy the static site so the new value is included in its build.
6. Confirm the API health endpoint returns `{"status":"ok"}` at `/api/health`.

Render generates `JWT_SECRET`; do not replace it with a publicly shared value. Render supplies `PORT`. The static site and API use Render URLs ending in `.onrender.com`. The free API service can spin down after inactivity.

## 3. Verify deployment

- Open the Render static-site URL and verify the frontend loads.
- Open the API health endpoint.
- Register a new account, log in, update the profile, add a project, publish it, and open the public `/u/:username` page.
- Verify registration and public profile loading without CORS or server errors.

Never use the local MongoDB URI in production, expose secrets in frontend variables, or commit `.env` files.
