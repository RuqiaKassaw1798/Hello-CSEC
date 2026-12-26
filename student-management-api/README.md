# Student Management API

## About the Project

This is a simple Student Management REST API built with Node.js and Express.js.

It allows users to add, view, update, and delete student information.

## Technologies Used

- Node.js
- Express.js
- JavaScript

## How to Run

1. Install the dependencies:

```bash
npm install
```

2. Start the server:

```bash
node server.js
```

3. Open:

```text
http://localhost:3001
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get one student |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

## Status Codes

- 200 – Successful request
- 201 – Student created
- 400 – Invalid information
- 404 – Student not found
- 500 – Server error

## Note

Student information is stored in a temporary array. The data resets when the server restarts.

## Author

CSEC-ASTU Bootcamp Backend Development Student
