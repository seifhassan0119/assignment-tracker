# Assignment Tracker

Full-stack assignment tracker with an Expo React Native frontend, Express backend, PostgreSQL database, and JWT authentication.

## Features

- Register and log in
- JWT-protected assignment API
- Add, delete, and list assignments
- Due dates
- Priority levels
- Completion tracking

## Project Structure

```text
assignment-tracker/
  backend/
    src/
      config/
      middleware/
      routes/
      db/
      server.js
    .env.example
    package.json
  frontend/
    App.js
    app.json
    babel.config.js
    src/
      api/
      components/
      context/
      screens/
    .env.example
    package.json
  README.md
```

## Prerequisites

- Node.js 20+
- PostgreSQL 14+
- Expo Go for phone testing, or Android Studio/Xcode for an emulator

## Database Setup

Create a PostgreSQL database, then run:

```bash
psql -d assignment_tracker -f backend/src/db/schema.sql
```

## Backend Setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Update `backend/.env` with your database connection and JWT secret. The backend runs on `http://localhost:5000`.

## Frontend In Browser

```bash
cd frontend
npm install
npm run dev
```

The web app runs on `http://localhost:5173`.

## Frontend On Phone

```bash
cd frontend
npm start
```

Expo will show a QR code. Scan it with Expo Go.

If you test on a real phone, `localhost` means the phone itself, not your computer. In `frontend/.env`, set:

```bash
EXPO_PUBLIC_API_URL=http://YOUR_COMPUTER_LAN_IP:5000/api
```

Example:

```bash
EXPO_PUBLIC_API_URL=http://192.168.1.25:5000/api
```

Your phone and computer must be on the same Wi-Fi network.

If you use an Android emulator, use:

```bash
EXPO_PUBLIC_API_URL=http://10.0.2.2:5000/api
```
