# Customer API

A simple REST API for customer management, developed as part
of the KodeHode Week 2 database integration assignment.

## Technologies

- Node.js
- Express
- Sequelize v6
- SQLite
- Postman

## Installation

```bash
npm install
```

## Start the server

Standard mode:

```bash
npm start
```

Development mode with automatic restart:

```bash
npm run dev
```

The server runs at http://localhost:3000.

## API Endpoints

| Method | Endpoint   | Description             |
| ------ | ---------- | ----------------------- |
| GET    | /customers | Retrieve all customers  |
| POST   | /customers | Register a new customer |

## Example POST Request

```json
{
  "name": "Ola Nordmann",
  "email": "ola@example.com"
}
```

## Database

Customer data is stored in a local SQLite database.
The database is created automatically when the server starts.
Data persists between server restarts.

## Testing

Manually tested with Postman:

- GET customers - 200 OK
- POST customer - 201 Created
- Data persistence after server restart - Passed

## Notes

This project is intended for local educational use.
Two moderate dependency vulnerabilities reported by npm audit
remain unresolved.

The database file and node_modules are excluded from Git.
