# COMP3123 Assignment 2: Employee Management Backend API

**Course:** COMP3123 Full Stack Development
**Assignment:** Assignment 2, MERN Application
**Student ID:** 101436656
**Database:** `comp3123_assignment2`
**Repository:** https://github.com/boadu-comp/101436656_comp3123_assignment2_reactjs

## 1. Overview

This directory contains the Node.js and Express backend for the Employee Management System.

The backend extends the secure REST API developed for Assignment 1 and integrates it with a React frontend.

It provides JWT authentication, employee CRUD operations, employee search, optional profile picture uploads, and MongoDB Atlas integration.

Each authenticated user can manage only the employee records associated with their account.

The frontend communicates with the backend through Axios. MongoDB connections and database operations are handled exclusively by the backend.

For full application documentation, see the [main README](../README.md).

## 2. Technology Stack

| Technology | Purpose |
| --- | --- |
| Node.js | JavaScript runtime |
| Express.js | REST API framework |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |
| JSON Web Token | Authentication |
| bcryptjs | Password hashing |
| Multer | Profile picture uploads |
| cors | Cross-origin resource sharing |
| express-validator | Request validation |
| Helmet | HTTP security headers |
| express-rate-limit | Request rate limiting |
| Winston | Application logging |
| dotenv | Environment configuration |
| Postman | API testing |

## 3. Backend Features

### Authentication

- User registration with username, email, and password
- User login using username or email
- Password hashing with bcrypt
- JWT generation and verification
- Protected employee endpoints
- Authentication errors for missing, invalid, or expired tokens

### Employee Management

- Create an employee
- Retrieve all employees belonging to the authenticated user
- Retrieve an individual employee
- Update employee information
- Delete an employee
- Enforce employee ownership on the server

### Employee Search

The search endpoint supports:

- Department filtering
- Position filtering
- Combined department and position filtering
- Case-insensitive matching
- Partial text matching
- Per-user ownership restrictions

### Profile Picture Management

Users can upload an optional employee profile picture.

Supported image types:

- JPEG
- PNG
- WebP

Maximum file size: **2 MB**.

Profile pictures are validated by the backend and stored locally during development.

When a profile picture is replaced, the previous picture is removed.

When an employee is deleted, the associated profile picture is also removed.

### Additional Security

- Helmet security headers
- CORS configuration
- Request validation
- Rate limiting
- Centralized error handling
- Application logging
- Health-check endpoint

## 4. Project Structure

```text
backend/
├── src/
│   ├── app.js
│   ├── server.js
│   ├── config/
│   │   ├── database.js
│   │   └── env.js
│   ├── controllers/
│   │   ├── employeeController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── authenticate.js
│   │   ├── errorHandler.js
│   │   ├── profileUpload.js
│   │   ├── rateLimiters.js
│   │   └── requestLogger.js
│   ├── models/
│   │   ├── Employee.js
│   │   └── User.js
│   ├── routes/
│   │   ├── employeeRoutes.js
│   │   └── userRoutes.js
│   ├── utils/
│   │   ├── ApiError.js
│   │   ├── asyncHandler.js
│   │   ├── employeeFields.js
│   │   ├── logger.js
│   │   └── profilePictures.js
│   └── validators/
│       └── requestValidators.js
├── tests/
│   └── employeeFields.test.js
├── scripts/
│   └── check-syntax.js
├── uploads/               # Generated locally, Git ignored
├── logs/                  # Generated locally, Git ignored
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 5. Installation

### Requirements

- A compatible Node.js and npm installation
- MongoDB Atlas or a locally running MongoDB server
- Git
- Postman for manual API testing

### Install Dependencies

From the backend directory:

```bash
npm install
```

### Configure Environment Variables

Create a local environment file:

```bash
cp .env.example .env
```

Example configuration:

```dotenv
PORT=3000
NODE_ENV=development

MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/comp3123_assignment2?retryWrites=true&w=majority

JWT_SECRET=REPLACE_WITH_A_STRONG_RANDOM_SECRET
JWT_EXPIRES_IN=1h

CORS_ORIGIN=http://localhost:5173
```

Replace the placeholder MongoDB URI and JWT secret with your own private values.

The database used for Assignment 2 is:

```text
comp3123_assignment2
```

Never upload real environment variables, database credentials, JWT secrets, or authentication tokens to GitHub.

### Start the Backend

```bash
npm run dev
```

The backend runs locally at:

```text
http://localhost:3000
```

The frontend runs separately at:

```text
http://localhost:5173
```

## 6. Health Check

**Endpoint:**

```http
GET /health
```

**Example successful response:**

```json
{
  "success": true,
  "status": "ok",
  "database": "connected"
}
```

The actual response may also contain additional server information such as uptime and timestamp.

## 7. API Endpoints

Base URL:

```text
http://localhost:3000
```

| Method | Endpoint | Description | Authentication |
| --- | --- | --- | --- |
| POST | `/api/v1/user/signup` | Register user | Public |
| POST | `/api/v1/user/login` | Login user | Public |
| GET | `/api/v1/emp/employees` | List owned employees | JWT |
| GET | `/api/v1/emp/employees/search` | Search owned employees | JWT |
| GET | `/api/v1/emp/employees/:eid` | Get one employee | JWT + Owner |
| POST | `/api/v1/emp/employees` | Create employee | JWT |
| PUT | `/api/v1/emp/employees/:eid` | Update employee | JWT + Owner |
| DELETE | `/api/v1/emp/employees?eid=ID` | Delete employee | JWT + Owner |

### Registration

**POST `/api/v1/user/signup`**

Example JSON body:

```json
{
  "username": "demo_user",
  "email": "demo@example.com",
  "password": "DemoPassword123!"
}
```

A successful registration returns HTTP `201 Created`.

### Login

**POST `/api/v1/user/login`**

Example JSON body:

```json
{
  "email": "demo@example.com",
  "password": "DemoPassword123!"
}
```

A successful login returns a JWT.

The frontend stores this token in browser sessionStorage and uses it for authenticated requests.

These are example credentials only.

### Protected Requests

Employee endpoints require a valid JWT:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

A missing, invalid, or expired token returns an authentication error.

### Create Employee

**POST `/api/v1/emp/employees`**

Example employee data:

```json
{
  "first_name": "Alex",
  "last_name": "Morgan",
  "email": "alex.morgan@example.com",
  "position": "Software Developer",
  "salary": 75000,
  "date_of_joining": "2026-10-15",
  "department": "Engineering"
}
```

The backend associates the record with the authenticated user.

For a request with a profile picture, use `multipart/form-data` and include the employee fields along with a file named `profile_picture`.

### Get Employees

**GET `/api/v1/emp/employees`**

Returns employee records belonging to the authenticated user.

### Search Employees

**GET `/api/v1/emp/employees/search`**

Example requests:

```http
GET /api/v1/emp/employees/search?department=Engineering

GET /api/v1/emp/employees/search?position=Developer

GET /api/v1/emp/employees/search?department=Engineering&position=Developer
```

Search requests require at least one supported filter.

Search results are case-insensitive and restricted to the authenticated user's employees.

### Get Single Employee

**GET `/api/v1/emp/employees/:eid`**

Returns the requested employee if the authenticated user owns the record.

### Update Employee

**PUT `/api/v1/emp/employees/:eid`**

Allows users to update employee information and optionally replace a profile picture.

The existing profile picture remains unchanged if no replacement is supplied.

### Delete Employee

**DELETE `/api/v1/emp/employees?eid=EMPLOYEE_ID`**

The employee ID must be passed as the `eid` query parameter.

Successful deletion returns:

```http
204 No Content
```

The backend also removes the employee's locally stored profile picture when present.

## 8. Profile Picture Uploads

Profile picture uploads are handled through Multer.

### Upload Requirements

| Property | Requirement |
| --- | --- |
| Form field | `profile_picture` |
| File types | JPEG, PNG, WebP |
| Maximum size | 2 MB |
| Storage | Local filesystem during development |
| File naming | Generated unique filename |
| File validation | MIME type and file signature checks |

Uploaded pictures are stored under:

```text
backend/uploads/employee-profiles/
```

The backend serves uploaded pictures at:

```text
http://localhost:3000/uploads/employee-profiles/FILENAME
```

Files are assigned generated names rather than using untrusted original filenames.

The uploads directory is excluded from Git.

**Deployment note:** Local filesystem uploads are suitable for development, but cloud deployment requires a durable storage strategy if the hosting platform uses ephemeral storage.

## 9. Database Models

### User Model

The User model contains account-related fields, including:

- Username
- Email
- Hashed password
- Creation and update timestamps

### Employee Model

The Employee model includes:

- First name
- Last name
- Email
- Position
- Salary
- Date of joining
- Department
- Profile picture path
- User ownership reference
- Creation and update timestamps

### Relationship

The relationship between users and employees is one-to-many.

One user can create multiple employees.

Each employee is associated with one user through the `user` field.

Employee ownership is enforced on the backend using the authenticated user's identity.

## 10. Authentication and Authorization

JWT authentication protects employee endpoints.

During login, the backend validates user credentials and issues a signed JWT.

For protected requests, authentication middleware verifies the token and identifies the authenticated user.

Employee ownership is checked before allowing access to individual employee records.

A user cannot retrieve, update, or delete another user's employees.

Common authentication and authorization responses include:

| Status | Meaning |
| --- | --- |
| 401 Unauthorized | Missing, invalid, or expired JWT |
| 403 Forbidden | Employee belongs to another user |
| 404 Not Found | Requested employee does not exist |

The server does not trust client-supplied ownership fields.

## 11. Input Validation and Error Handling

The backend validates user registration, login, employee fields, employee IDs, and search parameters.

Invalid requests return structured JSON errors.

Common HTTP status codes:

| Status | Description |
| --- | --- |
| 200 | Successful GET, login, or update |
| 201 | Created user or employee |
| 204 | Employee deleted |
| 400 | Invalid request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not found |
| 409 | Duplicate data |
| 413 | Profile picture exceeds 2 MB |
| 429 | Rate limit exceeded |
| 500 | Unexpected server error |

Unsupported profile picture formats return an error.

The centralized error handler prevents internal implementation details from being exposed unnecessarily.

## 12. Security Features

### Password Hashing

Passwords are hashed with bcrypt before being stored in MongoDB.

Plaintext passwords are not stored in the database.

### Helmet

Helmet configures security-related HTTP response headers.

### Rate Limiting

The API uses request rate limiting to help prevent excessive requests and authentication abuse.

### CORS

The backend accepts requests from the configured React frontend origin.

During local development:

```dotenv
CORS_ORIGIN=http://localhost:5173
```

The deployed frontend origin must be configured separately before cloud deployment.

### Application Logging

Winston records application activity and errors locally.

Log files are excluded from Git to avoid uploading generated log data.

## 13. Testing

### Code Checks

Run:

```bash
npm run check
npm test
```

These commands check JavaScript syntax and run the included backend tests.

### Postman Testing

The backend was manually tested using Postman.

Test scenarios included:

- User registration and login
- JWT authentication
- Employee creation
- Employee retrieval
- Employee updates
- Employee deletion
- Department and position searches
- Case-insensitive searches
- Searches returning no matches
- Invalid search parameters
- Missing and expired JWTs
- Cross-user ownership restrictions
- Profile picture uploads
- Invalid image formats
- Oversized image rejection
- Profile picture replacement
- Profile picture cleanup after employee deletion

The React frontend was also used to verify end-to-end employee CRUD operations.

## 14. Integration With React

The frontend is located in:

```text
../frontend/
```

The React application uses Axios to communicate with the Express API.

The backend handles:

1. Authentication and authorization
2. Employee data validation
3. MongoDB database operations
4. Employee search
5. Profile picture storage and cleanup
6. API responses and errors

The frontend handles forms, navigation, employee displays, user interaction, and API requests.

The frontend never connects directly to MongoDB.

## 15. Deployment

The full application has been tested locally.

Cloud deployment or Docker Compose configuration is still pending.

Before cloud deployment, the application will require:

- A reachable backend URL
- A configured frontend API URL
- An allowed frontend CORS origin
- MongoDB Atlas connection settings
- Secure environment variables
- Persistent storage for uploaded employee pictures, if needed

The README will be updated with deployment URLs and instructions after the deployment has been completed and verified.

## 16. GitHub Repository

The backend is included in the Assignment 2 repository:

https://github.com/boadu-comp/101436656_comp3123_assignment2_reactjs

See the root README for full installation instructions, frontend documentation, and submission details.

**Student ID:** 101436656
**Course:** COMP3123 Full Stack Development
**Assignment:** Assignment 2
