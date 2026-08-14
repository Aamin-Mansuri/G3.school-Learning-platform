# E-School — Programming Learning Platform (MERN)

A W3Schools-style learning platform: courses → modules → lessons, JWT auth with
student/admin roles, enrollment + per-lesson progress tracking, and a clean
REST API + React frontend. Built as a real, running full-stack app (not a mockup).

## What's implemented right now (Phase 1–4 of the build plan)

- **Phase 1 — Architecture**: full `client/` (React+Vite+Tailwind+Redux Toolkit)
  and `server/` (Express+Mongoose) scaffold, clean layered backend
  (routes/controllers/models/middleware/utils).
- **Phase 2 — Backend + MongoDB**: Mongoose models for `User, Course, Module,
  Lesson, Enrollment, Progress`, connected via `config/db.js`.
- **Phase 3 — Auth**: signup, login, JWT issue/verify, bcrypt hashing,
  `protect` + `adminOnly` middleware, and `/api/auth/me`. Signup is direct: account
  creation succeeds immediately and redirects the user to login. No OTP or SMTP is used.
- **Phase 4 — Courses & lessons**: full CRUD API for courses/modules/lessons
  (admin-protected writes, public reads), dynamic — admins add languages
  without touching code — plus enroll, mark-lesson-complete, and progress %
  calculation, wired to real frontend pages (Courses, Course Details, Lesson
  reader with sidebar + next/prev, Dashboard with live progress bars).

## Not yet built (next phases — same architecture, easy to slot in)

Quiz system, code playground (Monaco), coding challenges + secure execution
service, certificate generation, full admin CRUD UI, global search, dark mode
polish, rate limiting/security hardening, deployment configs. The data models
and API layout in section 17–18 of the spec are designed for these to attach
cleanly to what exists (e.g. `Quiz`/`Question`/`QuizResult` would sit right
next to `Lesson` the same way `Progress` does). Ask to continue with any of
these and it'll build on this codebase rather than starting over.

## Setup

### 1. Prereqs
- Node.js 18+
- MongoDB running locally (`mongodb://localhost:27017`) or an Atlas URI

### 2. Backend

```bash
cd server
cp .env.example .env    # fill in MONGO_URI, JWT_SECRET, etc.
npm install
npm run seed             # creates admin + student + sample courses/lessons
npm run dev               # starts on http://localhost:5000
```

Seeded accounts:
- Admin: `admin@eschool.dev` / `Admin123!`
- Student: `student@eschool.dev` / `Student123!`

### 3. Frontend

```bash
cd client
npm install
npm run dev               # starts on http://localhost:5173
```

The client is pre-configured (`.env` → `VITE_API_URL`) to talk to
`http://localhost:5000/api`.

### 4. Production build

```bash
cd client && npm run build     # outputs client/dist
cd server && npm start          # serve API (put client/dist behind nginx or
                                  # have Express serve it statically — see
                                  # server.js bottom section, commented)
```

### Deployment notes
- Backend: any Node host (Render, Railway, EC2). Set env vars, don't commit `.env`.
- Frontend: Vercel/Netlify, or served statically by the same Express app.
- Database: MongoDB Atlas for production; whitelist your host IP.
- Put a reverse proxy (nginx) in front for TLS + security headers in prod.
