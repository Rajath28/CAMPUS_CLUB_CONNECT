# CampusClubConnect (MERN starter)

A student project for connecting college clubs, discovering events, and sending collaboration requests.

## Requirements
- Node.js (LTS)
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Run locally
1. Open this folder in VS Code.
2. In `server`, create `.env` from `.env.example` and set `MONGO_URI`.
3. Backend terminal:
   ```powershell
   cd server
   npm install
   npm run seed
   npm run dev
   ```
4. A second terminal:
   ```powershell
   cd client
   npm install
   npm run dev
   ```
5. Open http://localhost:5173

The seed command clears and recreates the sample Club and Event collections. Do not run it after real data has been added.

## Deploy
Push the folder to GitHub. Deploy `server` as a Node web service and `client` as a Vite site, or configure Express to serve the built client. Set `MONGO_URI` only in the backend host's environment variables. For the Vercel frontend set `VITE_API_URL` to the public backend URL.
