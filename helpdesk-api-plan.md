# HelpDesk API final project plan

Create the course HelpDesk backend from Parts 2 and 3 in this workspace. It will use Express.js and MongoDB through Mongoose, with ticket workflows, authentication, and role based access.

## Scope

- Create the project from scratch because no HelpDesk starter project is available in this workspace.
- Follow the course architecture with routes, controllers, services, models, middleware, and database configuration.
- Implement persistent ticket CRUD and filtering, users, categories, comments, password hashing, JWT authentication, and USER / TECHNICIAN / ADMIN permissions from the PDFs.
- Include Postman request examples for successful operations and expected validation, authentication, and authorization failures.

## Environment

- Node.js and npm are available.
- Local MongoDB Community Server is installed and running; a ping to `mongodb://127.0.0.1:27017` succeeded. Use the course database name `helpdesk`.

## Completion evidence

- The API connects to the local MongoDB service before it starts listening.
- Course endpoints and access rules are represented in the project and a Postman collection.
- Setup, environment variables, admin seeding, and endpoint use are documented so the student can run and demonstrate the project.

## Delivered

- Implemented the Express API, Mongoose models and services, JWT authentication, bcrypt password hashing, and role checks in this workspace.
- Added `.env.example`, a local ignored `.env`, an administrator seed script, setup documentation, and Postman collection/environment files.
- Compared routes, models, and role rules against both PDFs. The required Part 2 CRUD contract and Part 3 auth, relationship, and role functions are implemented.
- Ran 36 API checks against a separate temporary MongoDB database, including success/error statuses and USER, TECHNICIAN, and ADMIN access rules; also confirmed a password is stored as a bcrypt hash and a ticket remains after an API restart.
- Confirmed the API connects to the local `helpdesk` MongoDB database and responds from `GET /`.
- Removed both temporary audit databases after verification; the course `helpdesk` database was not used by the audit.
- Installed the dependencies and lockfile; npm reported zero vulnerabilities after upgrading bcrypt and Mongoose.
