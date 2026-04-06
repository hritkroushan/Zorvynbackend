# Task Manager Backend API

A production-like backend project built with Node.js, Express.js, SQLite, JWT authentication, and bcrypt password hashing.

## Overview

This API supports:
- User registration and login
- JWT-protected task routes
- Create, fetch, update, and soft delete tasks
- Pagination and title search for tasks
- Clean layered architecture
- Automatic SQLite table creation on server startup

## Folder Structure

```text
task-manager-backend/
+-- src/
¦   +-- config/
¦   ¦   +-- db.js
¦   +-- controllers/
¦   ¦   +-- auth.controller.js
¦   ¦   +-- task.controller.js
¦   +-- services/
¦   ¦   +-- auth.service.js
¦   ¦   +-- task.service.js
¦   +-- models/
¦   ¦   +-- init.model.js
¦   +-- routes/
¦   ¦   +-- auth.routes.js
¦   ¦   +-- task.routes.js
¦   +-- middleware/
¦   ¦   +-- auth.middleware.js
¦   ¦   +-- error.middleware.js
¦   +-- utils/
¦   ¦   +-- response.js
¦   +-- app.js
+-- .env
+-- server.js
+-- package.json
+-- README.md
```

## Setup

1. Open terminal in the project folder.
2. Install dependencies:

```bash
npm install
```

3. Start the server:

```bash
npm start
```

4. Server runs at:

```text
http://localhost:5000
```

## Environment Variables

```env
PORT=5000
JWT_SECRET=replace_with_a_strong_secret
JWT_EXPIRES_IN=1d
DB_FILE=./task-manager.sqlite
```

## API Base URL

```text
http://localhost:5000/api
```

## Response Format

```json
{
  "success": true,
  "message": "string",
  "data": {}
}
```

## Endpoints

### Health
- `GET /api/health`

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

Register body:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123"
}
```

Login body:

```json
{
  "email": "john@example.com",
  "password": "Password123"
}
```

### Tasks
All task routes require `Authorization: Bearer <token>`.

- `POST /api/tasks`
- `GET /api/tasks?page=1&limit=10&search=build`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

Create task body:

```json
{
  "title": "Build backend",
  "description": "Finish task manager API",
  "status": "pending"
}
```

Update task body:

```json
{
  "title": "Build backend v2",
  "description": "Finalize and test the API",
  "status": "completed"
}
```

## Validation

- Name: minimum 2 characters
- Email: valid format
- Password: minimum 6 characters
- Title: minimum 3 characters
- Status: `pending`, `in-progress`, or `completed`

## Example cURL Requests

Register:

```bash
curl --location 'http://localhost:5000/api/auth/register' \
--header 'Content-Type: application/json' \
--data '{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123"
}'
```

Login:

```bash
curl --location 'http://localhost:5000/api/auth/login' \
--header 'Content-Type: application/json' \
--data '{
  "email": "john@example.com",
  "password": "Password123"
}'
```

Create task:

```bash
curl --location 'http://localhost:5000/api/tasks' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer YOUR_TOKEN' \
--data '{
  "title": "Build backend",
  "description": "Finish the task manager API",
  "status": "pending"
}'
```

Get tasks:

```bash
curl --location 'http://localhost:5000/api/tasks?page=1&limit=5&search=build' \
--header 'Authorization: Bearer YOUR_TOKEN'
```

Update task:

```bash
curl --location --request PUT 'http://localhost:5000/api/tasks/1' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer YOUR_TOKEN' \
--data '{
  "title": "Build backend v2",
  "description": "Finalize and test the API",
  "status": "completed"
}'
```

Delete task:

```bash
curl --location --request DELETE 'http://localhost:5000/api/tasks/1' \
--header 'Authorization: Bearer YOUR_TOKEN'
```

## Testing Flow

1. Register a user.
2. Login and copy the returned token.
3. Use the token on task endpoints.
4. Create a task.
5. Fetch tasks with pagination and search.
6. Update a task.
7. Delete the task.

## Notes

- Tasks are user-specific.
- Soft delete is implemented with `deleted_at`.
- SQLite DB is created automatically on first run.
