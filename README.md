# Campus Event Registration System

React (Vite) + Node/Express + MongoDB (Mongoose).

## Run

Start MongoDB (local) or use a MongoDB Atlas connection string.

Backend:

    cd backend
    npm install
    cp .env.example .env     # set MONGO_URI
    npm run dev              # http://localhost:5000

Frontend (second terminal):

    cd frontend
    npm install
    cp .env.example .env
    npm run dev              # http://localhost:5173

## API

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/events | Add event |
| GET | /api/events | All events |
| DELETE | /api/events/:id | Delete event |
| POST | /api/registrations | Register student |
| GET | /api/registrations | All registrations |

## Deploy on Render

1. Create a MongoDB Atlas cluster; in Network Access allow 0.0.0.0/0.
2. Backend: New Web Service, Root Directory `backend`, Build `npm install`, Start `npm start`,
   env var MONGO_URI (include /CampusEventDB before the ?). Do not set PORT.
3. Frontend: New Static Site, Root Directory `frontend`, Build `npm install && npm run build`,
   Publish Directory `dist`, env var VITE_API_URL = https://YOUR-BACKEND.onrender.com/api
4. Static Site > Redirects/Rewrites: source `/*`, destination `/index.html`, action Rewrite.
