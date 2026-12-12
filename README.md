# Gather — Event Ticket Booking System

A full-stack event discovery and ticket booking application built with React, Express, MongoDB, and JWT authentication.

## Features

- Register and log in with bcrypt-hashed passwords and JWTs
- Role-based admin access
- Authenticated upcoming-event listing and search by name, venue, category, date, and price
- Rich event imagery with automatic gradient fallbacks
- Responsive Tailwind marketplace UI with a split hero, search panel, category filters, and polished event cards
- Mobile navigation, trust metrics, mood-based discovery, three-step booking guidance, and a complete footer
- Dedicated event detail pages with ticket quantity and booking controls
- Reusable toast notifications for success and error feedback
- Atomic ticket booking with overbooking prevention
- Booking history and cancellation with seat restoration
- Admin event create, update, delete, and add-seat workflows
- Responsive Tailwind CSS interface

## Technology

| Area | Technology |
| --- | --- |
| Frontend | React 19, Vite, React Router, Tailwind CSS |
| Backend | Node.js, Express 5 |
| Database | MongoDB with Mongoose |
| Authentication | JWT and bcrypt |
| Backend tests | Jest and Supertest with MongoDB Memory Replica Set |
| Frontend tests | Vitest and React Testing Library |

## Local setup

### Requirements

- Node.js 20 or newer
- MongoDB Atlas or a local MongoDB deployment
- npm

### Backend

```bash
cd backend
npm install
cp .env.example .env
```

Set `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, and `CLIENT_URL` in `.env`.

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The SPA runs at `http://localhost:5173`. Set `VITE_API_URL` to the backend `/api` URL if it differs.

### Create an admin

```bash
cd backend
npm run seed:admin -- "Admin Name" admin@example.com "strong-password"
```

The script creates the admin or promotes an existing account with that email.

### Add demo events

```bash
cd backend
npm run seed:events
```

The script safely adds four upcoming demo events to the configured database.

## API

| Method | Endpoint | Access |
| --- | --- | --- |
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/events` | Authenticated |
| GET | `/api/events/search` | Authenticated |
| GET | `/api/events/:id` | Authenticated |
| POST | `/api/events` | Admin |
| PUT | `/api/events/:id` | Admin |
| DELETE | `/api/events/:id` | Admin |
| POST | `/api/events/:id/add-seats` | Admin |
| POST | `/api/events/:id/book` | Authenticated |
| GET | `/api/bookings/me` | Authenticated |
| POST | `/api/bookings/:id/cancel` | Authenticated |

## Tests

```bash
cd backend && npm test
cd frontend && npm test
cd frontend && npm run build
```

The backend tests use an ephemeral MongoDB replica set, so no external database is needed for tests. The test report is available in [TEST_REPORT.md](TEST_REPORT.md).

## Project structure

```text
backend/
  src/config, controllers, middleware, models, routes, scripts, services
  tests/
frontend/
  src/components, context, pages, services, test
prompts/
screenshots/
```

## My AI Usage

I used GitHub Copilot in VS Code as an AI coding assistant. It helped create the initial project structure, Express/Mongoose services, API and UI tests, React components, and project documentation. I reviewed and adjusted generated code, investigated test failures, and verified behavior with test runs and a production build.

AI accelerated repetitive scaffolding and made it easier to reason about transaction and validation paths. I remained responsible for requirements, architecture choices, security-sensitive configuration, test expectations, and final verification. No credentials or private data were intentionally placed in source control.

## Submission notes

- Keep `.env` files private; only `.env.example` is committed.
- The first commit for a fresh assessment repository should be dated after the assessment was received.
- Add the AI co-author trailer to commits where AI generated or materially changed code.
- Commit all source, tests, README, test report, prompt history, and screenshots before creating a Git bundle.

