# HelpDesk API

A course HelpDesk REST API built with Express.js, Mongoose, and MongoDB. The project keeps the routes, controllers, services, models, and middleware separated as shown in Parts 2 and 3 of the course PDFs.

## Requirements

- Node.js and npm
- MongoDB Community Server running at `mongodb://127.0.0.1:27017`
- Postman for the API walkthrough

MongoDB uses the `helpdesk` database. The API connects to MongoDB before it begins listening.

## Start the API

```powershell
npm install
npm run dev
```

The API runs at `http://localhost:3000`. Copy `.env.example` to `.env` if `.env` does not exist. Set `JWT_SECRET` to a random value with at least 32 characters. The local `.env` is ignored by Git.

## Create the first administrator

Set `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in `.env`. Use a password with at least 12 characters, then run:

```powershell
npm run seed:admin
```

The script hashes the password with bcrypt. Public registration always creates a `USER`; it never accepts a role from the request body.

## Authentication

Register with `POST /api/auth/register`:

```json
{
  "name": "Sara",
  "email": "sara@example.com",
  "password": "a-password-with-8-chars"
}
```

Log in with `POST /api/auth/login` and use the returned token on protected routes:

```http
Authorization: Bearer <token>
```

## API routes

| Method | Endpoint | Access |
| --- | --- | --- |
| GET | `/` | Public API status |
| POST | `/api/auth/register` | Public; creates USER |
| POST | `/api/auth/login` | Public |
| GET | `/api/tickets?status=OPEN&priority=HIGH` | Signed in; USER sees own, TECHNICIAN sees assigned, ADMIN sees all |
| GET | `/api/tickets/:id` | Owner, assigned technician, or ADMIN |
| POST | `/api/tickets` | Any signed in role; creator comes from the token |
| PUT | `/api/tickets/:id` | ADMIN |
| PATCH | `/api/tickets/:id/status` | Assigned TECHNICIAN or ADMIN |
| PATCH | `/api/tickets/:id/assign` | ADMIN; body contains `technicianId` |
| DELETE | `/api/tickets/:id` | ADMIN |
| GET | `/api/tickets/:id/comments` | Owner, assigned technician, or ADMIN |
| POST | `/api/tickets/:id/comments` | Owner, assigned technician, or ADMIN |
| GET | `/api/categories` | Signed in |
| POST | `/api/categories` | ADMIN |
| PUT | `/api/categories/:id` | ADMIN |
| DELETE | `/api/categories/:id` | ADMIN; blocked while tickets use it |
| GET | `/api/users` | ADMIN |
| PATCH | `/api/users/:id/role` | ADMIN |

Ticket `status` values are `OPEN`, `IN_PROGRESS`, `RESOLVED`, and `CLOSED`. `priority` values are `LOW`, `MEDIUM`, and `HIGH`. A new ticket needs a `title` and an existing category ID:

```json
{
  "title": "Laptop is very slow",
  "description": "It takes several minutes to start.",
  "priority": "HIGH",
  "category": "<category ObjectId>"
}
```

`createdBy` is taken from the verified JWT, so clients cannot create tickets on behalf of another user. Category IDs use MongoDB ObjectIds.

## Postman

Import `postman/HelpDesk.postman_collection.json` and `postman/HelpDesk.local.postman_environment.json`. Register a USER and save the login token as `userToken`. Log in with the seeded administrator and save `adminToken`. Register the technician candidate and copy its `_id` into `otherUserId`. Log in as that candidate while it is still a USER and save the token as `otherUserToken`; then promote it and log in again to save `technicianToken`. Create a category and copy its `_id` into `categoryId`, then create a ticket and copy its `_id` into `ticketId`. Copy the promoted user's `_id` into `technicianId` before assigning the ticket.

Run the requests in the collection to walk through registration/login, category setup, ticket creation and filtering, assignment, status updates, comments, and user administration. The PDF expected error cases include missing/invalid JWT (401), insufficient role (403), an inaccessible ticket (403), invalid body or ID (400), and missing resources (404). Restart the server after creating a ticket and fetch it again to demonstrate MongoDB persistence.

To demonstrate an expired JWT, temporarily set `JWT_EXPIRES_IN=1s` in `.env`, restart the API, log in to obtain a token, wait a few seconds, and call a protected route with that token. It should return 401. Restore `JWT_EXPIRES_IN=1h` afterward.

## Project layout

```text
src/
  app.js
  server.js
  seedAdmin.js
  config/database.js
  controllers/
  middleware/
  models/
  routes/
  services/
  utils/
postman/
```
