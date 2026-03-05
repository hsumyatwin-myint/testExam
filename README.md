# Exam App (Frontend + Backend)

This project now includes:

- React frontend (Vite)
- Node/Express backend with MongoDB connection

## 1) Environment setup

Create `.env` in project root (or copy from `.env.example`):

```env
VITE_API_URL=http://localhost:5050
PORT=5050
MONGODB_URI=mongodb://127.0.0.1:27017
MONGODB_DB_NAME=test
```

## 2) Install dependencies

```bash
npm install
```

## 3) Run backend

```bash
npm run server
```

Backend API:

- `POST /api/userdata/add` (writes to MongoDB collection `userdata`)
- `POST /api/appointments/add`
- `GET /api/appointments`
- `GET /api/health`

## 4) Run frontend

In another terminal:

```bash
npm run dev
```
