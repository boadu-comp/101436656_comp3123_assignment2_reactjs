# Employee Management System

**COMP3123 Full Stack Development | Assignment 2 (Frontend and MERN Integration)**
**Student ID:** 101436656
**Repository:** https://github.com/boadu-comp/101436656_comp3123_assignment2_reactjs

## Project Overview

The Employee Management System is a full-stack MERN application built by extending the secure Express backend from Assignment 1 and integrating a React frontend. Users can register, sign in, and manage their own employee records through a responsive web interface. The frontend communicates with a REST API using Axios; MongoDB is accessed only by the backend.

The application supports employee creation, viewing, editing, deletion, searching by department and position, and optional employee profile pictures.

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, React Router, Axios, React Bootstrap, Bootstrap 5, custom CSS |
| Backend | Node.js, Express, Mongoose, Multer, CORS |
| Database | MongoDB Atlas (`comp3123_assignment2`) |
| Security | JWT, bcrypt password hashing, Helmet, Express Validator, rate limiting, per-user employee authorization |
| Logging and testing | Winston, Postman, Node.js tests, ESLint, Vite production build |
| Version control | Git and GitHub |

## Features

- **Registration and login:** Register an account and sign in using JWT-based authentication.
- **Protected frontend routes:** Access to the dashboard and employee forms requires a login session. Logout clears the session token.
- **Employee directory:** View only employees belonging to the authenticated account, with name, email, position, department, salary and profile picture.
- **Create, read, update and delete:** Manage employee records using the backend REST API. Deletion requires confirmation.
- **Search:** Filter employees by department, position, or both. Searches are case-insensitive and scoped to the logged-in user.
- **Profile pictures:** Upload or replace an optional JPEG, PNG or WebP image, up to 2 MB. Old pictures are removed when replaced or when an employee is deleted.
- **Responsive interface:** The layout supports desktop, tablet and mobile screens, including a horizontally scrollable employee table.
- **API safeguards:** Backend validation, ownership checks, Helmet security headers, rate limiting, logging and a health check.

## Project Structure

```text
101436656_comp3123_assignment2_reactjs/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── validators/
│   ├── tests/
│   ├── scripts/
│   ├── .env.example
│   ├── package.json
│   └── README.md
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── CreateEmployee.jsx
│   │   │   └── EditEmployee.jsx
│   │   ├── services/api.js
│   │   ├── styles/theme.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

Generated directories such as `node_modules/`, `frontend/dist/`, local logs and uploaded employee pictures are not committed to Git. The local `.env` file is also excluded.

## Requirements

- Node.js and npm compatible with the installed Vite and backend dependencies
- A MongoDB Atlas cluster or a local MongoDB instance
- Git (to clone the repository)
- A modern web browser

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/boadu-comp/101436656_comp3123_assignment2_reactjs.git
cd 101436656_comp3123_assignment2_reactjs
```

If you already have the project locally, use your existing project folder instead of cloning it again.

### 2. Configure and run the backend

```bash
cd backend
npm install
cp .env.example .env
```

Open `backend/.env` and set the values required by the backend. For example:

```dotenv
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/comp3123_assignment2?retryWrites=true&w=majority
JWT_SECRET=REPLACE_WITH_A_LONG_RANDOM_SECRET
JWT_EXPIRES_IN=1h
CORS_ORIGIN=http://localhost:5173
```

The MongoDB URI above is a placeholder. Use your own Atlas connection string, and ensure it connects to the **`comp3123_assignment2`** database. Never commit the real `.env`, Atlas credentials, or JWT signing key.

Generate a strong local JWT secret if necessary:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Start the backend:

```bash
npm run dev
```

The API runs at **http://localhost:3000**. Verify it at **http://localhost:3000/health**. A healthy response includes `success: true`, `status: "ok"`, and `database: "connected"`.

### 3. Run the React frontend

Open a **second terminal** from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser. Keep both the backend and frontend servers running.

**Local API configuration:** The current frontend uses `http://localhost:3000` for Axios requests and profile picture URLs. This works for local development. Before cloud deployment, these URLs and the backend CORS origin must be configured for the deployed domains.

## API Endpoints

**Local API base URL:** `http://localhost:3000`

| Method | Endpoint | Purpose | Authentication |
| --- | --- | --- | --- |
| POST | `/api/v1/user/signup` | Register a user | Public |
| POST | `/api/v1/user/login` | Sign in and receive a JWT | Public |
| GET | `/api/v1/emp/employees` | List the signed-in user's employees | Bearer JWT |
| GET | `/api/v1/emp/employees/search?department=Engineering` | Search by department and/or position | Bearer JWT |
| GET | `/api/v1/emp/employees/:eid` | Retrieve one employee | Bearer JWT, owner |
| POST | `/api/v1/emp/employees` | Create an employee, optionally upload a picture | Bearer JWT |
| PUT | `/api/v1/emp/employees/:eid` | Update an employee, optionally replace picture | Bearer JWT, owner |
| DELETE | `/api/v1/emp/employees?eid=EMPLOYEE_ID` | Delete an employee and associated picture | Bearer JWT, owner |
| GET | `/health` | API and database health check | Public |

**Important:** Unlike the GET and PUT routes, the DELETE endpoint accepts the employee ID in the **`eid` query parameter**. A successful deletion returns `204 No Content`.

### Authentication

After login, the frontend stores the JWT in browser `sessionStorage` and Axios includes it in protected API requests:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

The frontend redirects users to the Login page when the API reports that the session is unauthorized. The backend validates the JWT and enforces employee ownership; frontend route protection alone is not a security boundary.

### Search requests

The search endpoint accepts either or both of these query parameters:

```http
GET /api/v1/emp/employees/search?department=Engineering
GET /api/v1/emp/employees/search?position=Developer
GET /api/v1/emp/employees/search?department=Engineering&position=Developer
```

At least one filter is required. Matches are case-insensitive, and results are limited to records owned by the authenticated user.

### Employee fields and picture upload

Employee fields include `first_name`, `last_name`, `email`, `position`, `department`, `salary`, and `date_of_joining`. When creating or editing employees, the React frontend sends these fields using `FormData`. An optional picture is submitted under the key `profile_picture`.

Accepted image formats are JPEG, PNG and WebP, with a maximum upload size of 2 MB. The backend validates the upload and stores picture paths in the employee records. Locally, uploaded pictures are served under `/uploads/employee-profiles/`.

## Security and Error Handling

- Passwords are hashed with bcrypt before storage.
- Protected employee routes require a verified JWT.
- Employee ownership is checked on the backend, not trusted from client input.
- Input validation rejects invalid fields and request values.
- Helmet supplies security-related HTTP response headers.
- Rate limiting helps protect authentication and API routes.
- Winston records application activity and errors locally.
- CORS permits the configured React frontend origin to call the API.
- Common responses include `400` for invalid input, `401` for missing or expired authentication, `403` for a different user's employee, `404` for missing resources, `413` for oversized profile pictures, and `429` for rate limits.

## Testing

### Backend

From `backend/`:

```bash
npm run check
npm test
```

Additional API tests were performed manually in Postman, including authentication, employee ownership, employee CRUD, search filters, upload validation and picture cleanup.

### Frontend

From `frontend/`:

```bash
npm run lint
npm run build
```

Both commands completed successfully in local testing. Responsive layouts were checked at desktop (`1280 × 800`), tablet (`768 × 1024`) and mobile (`375 × 812`) viewports. The employee table scrolls horizontally on narrow screens.

## Deployment

**Not yet deployed.** Assignment 2 requires either **Docker Compose** or **cloud deployment** for the complete application. Local development alone does not meet this deployment requirement.

Before deploying to the cloud, configure the frontend API base URL, backend CORS origin, MongoDB connection and persistent profile picture storage. The current local upload folder should not be treated as durable storage on a serverless hosting platform.

The public frontend and backend URLs will be added here after successful deployment and end-to-end verification.
