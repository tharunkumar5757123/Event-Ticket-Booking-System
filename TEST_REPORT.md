# Test Report

## Environment

- Node.js 22.20.0
- npm 11.6.1
- Windows

## Results

| Suite | Command | Result |
| --- | --- | --- |
| Backend API | `cd backend && npm test` | Passed: 6/6 tests |
| Frontend UI | `cd frontend && npm test` | Passed: 1/1 test |
| Frontend build | `cd frontend && npm run build` | Passed |

## Backend coverage

- User registration and JWT issuance
- Duplicate email rejection
- Admin-only event creation
- Unique event-code rejection
- Atomic booking and ticket-price calculation
- Invalid ticket-count rejection
- Overbooking rejection
- Cancellation and seat restoration

## Frontend coverage

- Event discovery page renders successfully after the premium UI redesign

The frontend test suite and production build completed successfully. Backend tests use MongoDB Memory Replica Set to exercise transaction behavior without requiring a persistent database.

