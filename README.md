# Secure Internship Application

A simple internship application web application built with HTML, CSS, JavaScript, Node.js, Express, and SQLite.

## Features

- Loads internship data from an API
- Loading and failure states
- Internship application form
- Client-side validation
- Server-side validation
- Rate limiting
- Secure HTTP headers using Helmet
- Parameterized SQLite queries
- Application data stored in SQLite

## Project Structure

```text
secure-internship-app/
├── backend/
│   ├── server.js
│   └── internship.db
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── tests/
│   └── test-report.md
├── SECURITY.md
└── README.md
```

## How to Run

### 1. Install dependencies

```bash
npm install
```

### 2. Start the backend

```bash
node backend/server.js
```

The API runs at:

```text
http://localhost:5000
```

### 3. Open the frontend

Open:

```text
frontend/index.html
```

in a browser.

## API Endpoints

### Health Check

```text
GET /api/health
```

### Get Internships

```text
GET /api/internships
```

### Submit Application

```text
POST /api/applications
```

## Security

Security measures are documented in `SECURITY.md`.

The application uses rate limiting, Helmet security headers, server-side validation, and parameterized database queries.