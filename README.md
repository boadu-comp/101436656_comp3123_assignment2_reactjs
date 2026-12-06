# Employee Management System

**Course:** COMP3123 Full Stack Development

**Assignment:** Assignment 2 (Frontend and MERN Integration)

**Student Name:** Bakim Boadu

**Student ID:** 101436656

**GitHub Repository:** https://github.com/boadu-comp/101436656_comp3123_assignment2_reactjs

## 1. Project Overview

The Employee Management System is a full-stack MERN application developed for COMP3123 Assignment 2.

The project extends the secure Node.js and Express REST API developed for Assignment 1 and integrates it with a React frontend.

Users can register, log in, and manage their own employee records through a responsive web interface. The application supports employee creation, retrieval, updating, deletion, searching by department and position, and optional profile picture uploads.

The React frontend communicates with the Express backend through Axios. MongoDB database operations are handled exclusively by the backend.

Employee records are associated with individual user accounts, and the backend enforces authentication and authorization.

## 2. Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, JavaScript, JSX |
| Routing | React Router |
| HTTP Client | Axios |
| UI Framework | React Bootstrap, Bootstrap 5 |
| Styling | Custom CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| File Uploads | Multer |
| Security | Helmet, CORS, Express Validator, Rate Limiting |
| Logging | Winston |
| Testing | Postman, Node.js Tests, ESLint, Vite Build |
| Version Control | Git and GitHub |

## 3. Application Features

### User Authentication

- Register an account using a username, email, and password.
- Log in using valid account credentials.
- Receive a JWT after successful authentication.
- Store the JWT in browser sessionStorage.
- Access protected React routes after logging in.
- Automatically redirect to the Login page when authentication is required.
- Log out and clear the authentication session.

Passwords are hashed before being stored in MongoDB.

The backend validates JWTs and does not rely solely on frontend route protection.

### Employee Dashboard

The Dashboard displays employee records belonging to the authenticated user.

It includes:

- Employee names and email addresses
- Positions and departments
- Salary information
- Employee profile pictures
- Edit and Delete actions
- Search filters
- Employee summary cards

The summary cards display:

- Number of employees in the current results
- Number of departments represented
- Number of employees with profile pictures

### Employee Management

Authenticated users can:

- Create an employee record.
- Retrieve their employee records.
- View individual employee details.
- Edit existing employee information.
- Delete employee records.
- Upload and replace employee profile pictures.

The application displays success and error messages after operations.

A confirmation dialog is displayed before deleting an employee.

### Employee Search

Employees can be searched using:

- Department
- Position
- Department and position together

Search functionality supports case-insensitive and partial-text matching.

Search results are restricted to employees owned by the authenticated user.

### Profile Picture Management

Employees can have an optional profile picture.

Supported file formats:

- JPEG
- PNG
- WebP

Maximum file size: **2 MB**.

The frontend validates the selected file before uploading it.

The backend performs additional validation, including MIME type and file signature checks.

Uploaded files receive generated unique filenames.

When a profile picture is replaced, the previous file is removed.

When an employee is deleted, the associated profile picture is also removed.

### Responsive Design

The application uses a custom navy, blue, and white theme.

Design features include:

- Responsive navigation bar
- Modern homepage
- Login and Registration pages
- Employee Dashboard with summary cards
- Employee directory
- Styled search filters
- Add and Edit Employee forms
- Profile picture upload controls
- Employee deletion confirmation modal
- Success and error notifications

The layout supports desktop, tablet, and mobile screens.

The employee table scrolls horizontally on smaller screens so users can access all columns, including Edit and Delete.

## 4. Project Structure

```text
101436656_comp3123_assignment2_reactjs/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js
│   │   │   └── env.js
│   │   ├── controllers/
│   │   │   ├── employeeController.js
│   │   │   └── userController.js
│   │   ├── middleware/
│   │   │   ├── authenticate.js
│   │   │   ├── errorHandler.js
│   │   │   ├── profileUpload.js
│   │   │   ├── rateLimiters.js
│   │   │   └── requestLogger.js
│   │   ├── models/
│   │   │   ├── Employee.js
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   ├── employeeRoutes.js
│   │   │   └── userRoutes.js
│   │   ├── utils/
│   │   │   ├── ApiError.js
│   │   │   ├── asyncHandler.js
│   │   │   ├── employeeFields.js
│   │   │   ├── logger.js
│   │   │   └── profilePictures.js
│   │   ├── validators/
│   │   │   └── requestValidators.js
│   │   ├── app.js
│   │   └── server.js
│   ├── scripts/
│   │   └── check-syntax.js
│   ├── tests/
│   │   └── employeeFields.test.js
│   ├── .env.example
│   ├── .gitignore
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── CreateEmployee.jsx
│   │   │   └── EditEmployee.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   └── theme.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

Generated directories, dependencies, build output, local logs, and uploaded profile pictures are excluded from Git.

## 5. Installation and Setup

### Prerequisites

- Node.js and npm compatible with the project dependencies
- MongoDB Atlas account or a compatible MongoDB instance
- Git
- A modern web browser
- Postman for optional API testing

### Step 1: Clone the Repository

```bash
git clone https://github.com/boadu-comp/101436656_comp3123_assignment2_reactjs.git

cd 101436656_comp3123_assignment2_reactjs
```

If the project already exists locally, use the existing project directory.

### Step 2: Install Backend Dependencies

Navigate to the backend folder:

```bash
cd backend

npm install
```

### Step 3: Configure Backend Environment Variables

Create an environment file from the provided example:

```bash
cp .env.example .env
```

Configure the environment variables required by the backend.

Example:

```dotenv
PORT=3000
NODE_ENV=development

MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/comp3123_assignment2?retryWrites=true&w=majority

JWT_SECRET=REPLACE_WITH_A_LONG_RANDOM_SECRET
JWT_EXPIRES_IN=1h

CORS_ORIGIN=http://localhost:5173
```

Replace the placeholder credentials with your own MongoDB connection information.

The Assignment 2 database is:

```text
comp3123_assignment2
```

Never upload the real `.env` file or expose database credentials and JWT secrets.

A random JWT secret can be generated using:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

### Step 4: Start the Backend

From the `backend` directory:

```bash
npm run dev
```

The backend runs at:

http://localhost:3000

Verify that the backend is running:

http://localhost:3000/health

A successful health-check response includes:

```json
{
  "success": true,
  "status": "ok",
  "database": "connected"
}
```

The response may include additional server information.

### Step 5: Install Frontend Dependencies

Open a second terminal in the main project directory.

```bash
cd frontend

npm install
```

### Step 6: Start the Frontend

```bash
npm run dev
```

The React application runs at:

http://localhost:5173

Keep the backend and frontend servers running simultaneously.

The frontend requires the backend to be available for authentication and employee management features.

## 6. Frontend Routes

The application uses React Router for client-side navigation.

| Route | Page | Description |
| --- | --- | --- |
| `/` | Home | Application overview and navigation |
| `/login` | Login | User authentication |
| `/register` | Register | New account registration |
| `/dashboard` | Dashboard | Employee directory and management |
| `/employees/new` | Add Employee | Create a new employee |
| `/employees/:eid/edit` | Edit Employee | Update employee information |

The Dashboard, Add Employee, and Edit Employee pages require an authenticated session.

Authentication is also independently enforced by the backend API.

## 7. Backend API Documentation

### Base URL

```text
http://localhost:3000
```

### API Endpoints

| Method | Endpoint | Purpose | Authentication |
| --- | --- | --- | --- |
| POST | `/api/v1/user/signup` | Register a user | Public |
| POST | `/api/v1/user/login` | Log in and receive JWT | Public |
| GET | `/api/v1/emp/employees` | Retrieve owned employees | JWT |
| GET | `/api/v1/emp/employees/search` | Search employees | JWT |
| GET | `/api/v1/emp/employees/:eid` | Retrieve individual employee | JWT and ownership |
| POST | `/api/v1/emp/employees` | Create employee | JWT |
| PUT | `/api/v1/emp/employees/:eid` | Update employee | JWT and ownership |
| DELETE | `/api/v1/emp/employees?eid=ID` | Delete employee | JWT and ownership |
| GET | `/health` | Application health check | Public |

### User Registration

**Endpoint:**

```http
POST /api/v1/user/signup
```

Example JSON request:

```json
{
  "username": "demo_user",
  "email": "demo@example.com",
  "password": "ExamplePassword123!"
}
```

A successful registration returns HTTP `201 Created`.

### User Login

**Endpoint:**

```http
POST /api/v1/user/login
```

Example JSON request:

```json
{
  "email": "demo@example.com",
  "password": "ExamplePassword123!"
}
```

A successful login returns a JWT that can be used for authenticated API requests.

These credentials are examples only.

### Authentication Header

Protected employee endpoints require:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

The backend verifies the JWT before processing protected requests.

### Create Employee

**Endpoint:**

```http
POST /api/v1/emp/employees
```

Example employee data:

```json
{
  "first_name": "Alex",
  "last_name": "Morgan",
  "email": "alex.morgan@example.com",
  "position": "Software Developer",
  "department": "Engineering",
  "salary": 75000,
  "date_of_joining": "2026-10-15"
}
```

The backend associates the new employee with the authenticated user.

When uploading a profile picture, the frontend submits the employee information using `multipart/form-data`.

The optional picture field is named:

```text
profile_picture
```

### Retrieve Employees

**Endpoint:**

```http
GET /api/v1/emp/employees
```

Returns employee records belonging to the authenticated user.

### Search Employees

**Endpoint:**

```http
GET /api/v1/emp/employees/search
```

Search by department:

```http
GET /api/v1/emp/employees/search?department=Engineering
```

Search by position:

```http
GET /api/v1/emp/employees/search?position=Developer
```

Search by both:

```http
GET /api/v1/emp/employees/search?department=Engineering&position=Developer
```

At least one search parameter is required.

Search matching is case-insensitive and supports partial matches.

The backend restricts search results to employees owned by the authenticated user.

### Retrieve Individual Employee

**Endpoint:**

```http
GET /api/v1/emp/employees/:eid
```

Returns an employee record if the authenticated user owns it.

### Update Employee

**Endpoint:**

```http
PUT /api/v1/emp/employees/:eid
```

Allows the authenticated owner to update employee information.

A new profile picture can optionally be uploaded.

If no replacement picture is provided, the existing picture remains unchanged.

### Delete Employee

**Endpoint:**

```http
DELETE /api/v1/emp/employees?eid=EMPLOYEE_ID
```

The employee ID must be supplied using the `eid` query parameter.

A successful deletion returns:

```http
204 No Content
```

The backend also removes the employee's locally stored profile picture when applicable.

## 8. Database Design

The application uses MongoDB Atlas with Mongoose.

Database:

```text
comp3123_assignment2
```

### User Model

User records contain account information, including:

- Username
- Email
- Hashed password
- Creation and update timestamps

### Employee Model

Employee records contain:

- First name
- Last name
- Email
- Position
- Department
- Salary
- Date of joining
- Profile picture path
- User ownership reference
- Creation and update timestamps

### User and Employee Relationship

One user can own multiple employee records.

Each employee references the user who created it.

The backend uses this ownership relationship to restrict access to employee data.

## 9. Profile Picture Uploads

Profile picture uploads are handled by Multer.

| Property | Value |
| --- | --- |
| Field name | `profile_picture` |
| Supported formats | JPEG, PNG, WebP |
| Maximum size | 2 MB |
| Filename | Generated unique identifier |
| Validation | MIME type and image file signature |
| Local storage | `backend/uploads/employee-profiles/` |

During local development, uploaded images are served from:

```text
http://localhost:3000/uploads/employee-profiles/FILENAME
```

The backend validates uploaded files and rejects unsupported formats or files exceeding the size limit.

Existing files are removed when a picture is replaced or an employee record is deleted.

The uploads directory is excluded from Git.

Local filesystem storage is intended for development. Durable file storage must be addressed for deployment platforms where local files are temporary.

## 10. Authentication and Security

### JWT Authentication

The backend issues JWTs after successful login.

Protected API requests require a valid token.

The frontend stores the token in sessionStorage and attaches it to authenticated Axios requests.

Logout clears the stored session token.

### Password Security

Passwords are hashed with bcrypt before being stored in MongoDB.

Plaintext passwords are not stored.

### Employee Ownership

Each employee belongs to a specific user.

The backend checks employee ownership when retrieving, updating, or deleting individual employee records.

Users cannot access employees owned by other accounts.

### Input Validation

Express Validator checks submitted information, including:

- Registration and login fields
- Employee data
- Employee IDs
- Search parameters
- Supported request fields

### File Upload Validation

Multer enforces supported image types and file size restrictions.

File signature checks provide additional validation.

### Helmet

Helmet configures security-related HTTP response headers.

### Rate Limiting

Rate limiting helps prevent excessive requests and authentication abuse.

### CORS

The backend uses CORS to permit requests from the configured frontend origin.

During local development:

```dotenv
CORS_ORIGIN=http://localhost:5173
```

The deployed frontend origin must be configured before cloud deployment.

### Application Logging

Winston records application events and errors.

Generated log files are excluded from version control.

### Error Handling

The backend uses centralized error handling and structured JSON responses.

Common HTTP responses include:

| HTTP Status | Meaning |
| --- | --- |
| 200 | Successful request |
| 201 | Resource created |
| 204 | Employee deleted |
| 400 | Invalid request |
| 401 | Missing, invalid, or expired authentication |
| 403 | Unauthorized access to another user's employee |
| 404 | Resource not found |
| 409 | Duplicate data |
| 413 | Profile picture exceeds 2 MB |
| 429 | Rate limit exceeded |
| 500 | Unexpected server error |

## 11. Frontend Implementation

### Application Components

| Component | Description |
| --- | --- |
| `App.jsx` | Routing, navigation, and authentication state |
| `Login.jsx` | User login form |
| `Register.jsx` | Account registration form |
| `Dashboard.jsx` | Employee listing, search, and deletion |
| `CreateEmployee.jsx` | Employee creation form |
| `EditEmployee.jsx` | Employee editing form |
| `api.js` | Axios API client |
| `theme.css` | Global theme and responsive styling |

### Axios Integration

The frontend uses Axios to send HTTP requests to the Express API.

The shared API client is located in:

```text
frontend/src/services/api.js
```

The application includes the authentication token in protected requests.

### Forms and Validation

The frontend provides:

- Required-field validation
- Email input validation
- Password confirmation
- Positive salary validation
- Date input
- Profile picture type validation
- Profile picture size validation
- API error notifications

The backend independently validates all submitted data.

### Design Theme

The custom theme is located at:

```text
frontend/src/styles/theme.css
```

Main theme colours:

| Colour | Hex |
| --- | --- |
| Navy | `#17263D` |
| Blue | `#2563EB` |
| Background | `#F4F7FB` |
| White | `#FFFFFF` |
| Success Green | `#16A34A` |

The theme provides consistent typography, navigation, buttons, forms, cards, tables, and responsive layouts.

## 12. Testing

### Backend Testing

Navigate to the backend directory:

```bash
cd backend
```

Run the JavaScript syntax checks:

```bash
npm run check
```

Run the automated backend tests:

```bash
npm test
```

### Postman Testing

The backend was manually tested using Postman.

Test scenarios included:

- User registration
- User login
- JWT authentication
- Employee creation
- Employee retrieval
- Employee updates
- Employee deletion
- Department search
- Position search
- Combined department and position search
- Case-insensitive searching
- No-match search results
- Invalid search parameters
- Missing JWT
- Expired JWT
- Cross-user ownership restrictions
- Profile picture uploads
- Invalid file type rejection
- Oversized file rejection
- Profile picture replacement
- Profile picture cleanup after deletion

### Frontend Testing

Navigate to the frontend directory:

```bash
cd frontend
```

Run ESLint:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

The frontend passed ESLint and Vite production build checks during local development.

Manual testing covered registration, authentication, employee listing, search, creation, editing, deletion, and profile picture functionality.

### Responsive Testing

Responsive testing was performed using Firefox Responsive Design Mode.

| Device | Viewport | Result |
| --- | --- | --- |
| Desktop | 1280 x 800 | Passed |
| Tablet | 768 x 1024 | Passed |
| Mobile | 375 x 812 | Passed |

The mobile navigation collapses appropriately, summary cards stack vertically, form controls adapt to smaller screens, and the employee directory supports horizontal scrolling.

## 13. Git and Version Control

Git is used to track project changes.

The application is hosted in the following GitHub repository:

https://github.com/boadu-comp/101436656_comp3123_assignment2_reactjs

The repository contains both the backend and frontend source code.

The `.gitignore` configuration excludes:

- `node_modules/`
- `.env` files containing credentials
- `frontend/dist/`
- Generated logs
- Locally uploaded employee pictures

Private credentials, JWTs, and generated files should never be committed.

## 14. Deployment

**Deployment status: Pending**

The application currently runs successfully in local development.

Assignment 2 requires the complete application to run using Docker Compose or cloud deployment.

Before cloud deployment, the application must be configured with:

- A deployed backend URL
- A deployed frontend URL
- Production MongoDB connection settings
- Secure environment variables
- Correct backend CORS configuration
- Configurable frontend API and image URLs
- Persistent employee profile picture storage, where required

The current frontend uses `http://localhost:3000` for local API requests and profile pictures.

These URLs must be made configurable before deploying to a separate frontend and backend hosting environment.

The deployed frontend and backend URLs will be added after successful deployment and end-to-end testing.
