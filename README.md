# AI-Based Smart Complaint Management System

This project is a reframed MERN Stack case study based on the earlier AI candidate shortlisting application. It now supports complaint registration, complaint tracking, AI-based analysis, secure authentication, and Render-ready deployment.

## Features

- Complaint registration with name, email, title, description, category, location, and status
- Complaint tracking dashboard with category filter and location search
- Complaint status update module
- AI-generated priority, department recommendation, summary, and auto-response
- JWT authentication with bcrypt password hashing
- MongoDB schema validation and REST APIs
- Render deployment configuration

## Tech Stack

- Frontend: React, Axios, CSS
- Backend: Node.js, Express.js, Mongoose
- Database: MongoDB Atlas / MongoDB
- AI API: OpenRouter-compatible chat completion API with heuristic fallback
- Authentication: JWT + bcryptjs

## Project Structure

```text
END-P/
  backend/
    controllers/
    middleware/
    models/
    routes/
    utils/
    server.js
  frontend/
    src/
      components/
      App.js
      config.js
  docs/
  render.yaml
  README.md
```

## Important API Endpoints

### Auth APIs

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Complaint APIs

- `POST /api/complaints`
- `GET /api/complaints`
- `GET /api/complaints/search?location=Ghaziabad`
- `GET /api/complaints/:id`
- `PUT /api/complaints/:id`
- `DELETE /api/complaints/:id`

### AI API

- `POST /api/ai/analyze`

## Environment Setup

Create these files before running:

- [backend/.env](C:/Users/TANUG/Desktop/END-P/backend/.env)
- [frontend/.env](C:/Users/TANUG/Desktop/END-P/frontend/.env)

Use the example files:

- [backend/.env.example](C:/Users/TANUG/Desktop/END-P/backend/.env.example)
- [frontend/.env.example](C:/Users/TANUG/Desktop/END-P/frontend/.env.example)

## Local Run Commands

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm start
```

## Render Deployment

The repo includes [render.yaml](C:/Users/TANUG/Desktop/END-P/render.yaml) for backend and frontend deployment setup.

## Exam Report

The printable report files are:

- [docs/PROJECT_REPORT.html](C:/Users/TANUG/Desktop/END-P/docs/PROJECT_REPORT.html)
- [docs/PROJECT_REPORT.pdf](C:/Users/TANUG/Desktop/END-P/docs/PROJECT_REPORT.pdf)

Before final Moodle submission, add your own screenshots for:

- Complaint form output
- Complaint list page
- Status update page
- AI analysis result
- Postman or Thunder Client request screenshots
- MongoDB collection screenshot
- Render deployment screenshots
