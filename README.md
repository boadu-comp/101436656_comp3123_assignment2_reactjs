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

The React frontend communicates with the Express backend through Axios. MongoDB database operations are handled exclusively by the backend. Employee profile pictures are stored in Cloudinary and delivered using secure HTTPS URLs.

Employee records are associated with individual user accounts, and the backend enforces authentication and authorization. The frontend is deployed on Vercel, the backend on Render, and the database is hosted on MongoDB Atlas.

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
| File Uploads and Image Storage | Multer, Cloudinary |
| Security | Helmet, CORS, Express Validator, Rate Limiting |
| Logging | Winston |
| Testing | Postman, Node.js Tests, ESLint, Vite Build |
| Version Control | Git and GitHub |
| Cloud Hosting | Vercel (frontend), Render (backend) |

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

The frontend validates the selected file before uploading it. The backend performs additional checks, including MIME type and file signature validation, using Multer.

The Express backend uploads validated image data to **Cloudinary** using the Node.js SDK. It generates a unique public ID for each image and saves the returned HTTPS image URL in the employee's MongoDB record.

When an image is replaced, the previous Cloudinary asset is deleted after the employee record is successfully updated. When an employee is deleted, the associated Cloudinary image is also removed. Older local image paths are handled for backward compatibility, but Render's filesystem is not persistent storage.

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
│   │   │   ├── cloudinary.js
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
│   │   │   ├── api.js
│   │   │   └── config.js
│   │   ├── styles/
│   │   │   └── theme.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vercel.json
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

CLOUDINARY_CLOUD_NAME=YOUR_CLOUD_NAME
CLOUDINARY_API_KEY=YOUR_API_KEY
CLOUDINARY_API_SECRET=YOUR_API_SECRET
```

Replace the placeholders with your own MongoDB connection details and Cloudinary credentials. Keep the API secret and JWT secret only in the backend environment. Never put Cloudinary private credentials in the Vite frontend.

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

### Step 6: Configure and Start the Frontend

Create the optional local frontend environment file from the example, from inside `frontend/`:

```bash
cp .env.example .env.local
```

Configure the backend URL for local development:

```dotenv
VITE_BACKEND_URL=http://localhost:3000
```

The app defaults to `http://localhost:3000` if `VITE_BACKEND_URL` is not defined. Restart Vite after changing environment variables.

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

### Base URLs

Local development:

```text
http://localhost:3000
```

Production backend:

```text
https://comp3123-assignment2-api.onrender.com
```

All API endpoints below are relative to the selected backend base URL.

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

The backend also removes the employee's associated Cloudinary profile picture when applicable. Legacy local files are cleaned up when present.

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
- Profile picture HTTPS URL (or legacy local path)
- User ownership reference
- Creation and update timestamps

### User and Employee Relationship

One user can own multiple employee records.

Each employee references the user who created it.

The backend uses this ownership relationship to restrict access to employee data.

## 9. Profile Picture Uploads

Multer receives the uploaded file and validates its content before the backend sends it to Cloudinary.

| Property | Value |
| --- | --- |
| Field name | `profile_picture` |
| Supported formats | JPEG, PNG, WebP |
| Maximum file size | 2 MB |
| File naming | Application-generated unique public ID |
| Validation | MIME type and image file signature |
| Storage provider | Cloudinary |
| MongoDB field | `profile_picture` stores the secure image URL |
| Asset identifier prefix | `comp3123-assignment2/employee-profiles/` |

### Upload Flow

1. The frontend sends employee data and the optional picture using `multipart/form-data`.
2. Multer receives the image in memory and the backend validates the file signature against its declared type.
3. The backend uploads the image to Cloudinary through the Node.js SDK.
4. Cloudinary returns a secure HTTPS URL, which is stored in MongoDB.
5. The frontend displays Cloudinary URLs directly. Legacy `/uploads/employee-profiles/...` paths are supported for backward compatibility.

### Image Replacement and Cleanup

If a database create or update operation fails after a new image has been uploaded, the backend attempts to delete the new image. After a successful image replacement, it attempts to delete the previous image. Deleting an employee also attempts to delete the employee's stored image. Cleanup failures are logged rather than reversing a completed database operation.

A previous filesystem-based upload implementation saved pictures in `backend/uploads/employee-profiles/`. This directory remains excluded from Git and is retained only for legacy compatibility. **New uploads use Cloudinary in both local development and production.** The Render free-tier filesystem should not be relied upon for persistent image storage.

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

In production, `CORS_ORIGIN` is set to the exact Vercel origin (without a trailing slash):

```dotenv
CORS_ORIGIN=https://101436656-comp3123-assignment2-reac.vercel.app
```

The backend permits requests from this configured origin.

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
| `api.js` | Axios API client and JWT request interceptor |
| `config.js` | Configurable backend URL and profile picture URL handling |
| `theme.css` | Global theme and responsive styling |

### Axios Integration

The frontend uses Axios to send HTTP requests to the Express API.

The shared API client is located in:

```text
frontend/src/services/api.js
```

Backend URL configuration and image URL handling are defined in `frontend/src/services/config.js`. The frontend uses `VITE_BACKEND_URL` at build time to target the appropriate backend.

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

### Production End-to-End Verification

The deployed Vercel frontend and Render backend were tested together against MongoDB Atlas and Cloudinary. Verified scenarios included:

- Login and authenticated Dashboard access
- Employee listing and profile picture display
- Search by department, position, and combined filters; no-match and clear-filter behavior
- Creating a temporary employee with a profile picture
- Updating that employee's position, salary, and profile picture
- Confirming the upload response contains a Cloudinary HTTPS URL
- Deleting the temporary employee and verifying the employee count decreased
- Confirming Cloudinary removed the deleted employee's image while retaining the other employee's image

After testing, the temporary employee was removed and the original employee record was retained.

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

**Deployment status: Complete**

The full MERN application is deployed to the cloud:

| Service | Provider | URL |
| --- | --- | --- |
| React frontend | Vercel | https://101436656-comp3123-assignment2-reac.vercel.app |
| Node.js / Express API | Render | https://comp3123-assignment2-api.onrender.com |
| API health check | Render | https://comp3123-assignment2-api.onrender.com/health |
| Database | MongoDB Atlas | `comp3123_assignment2` |
| Employee image storage | Cloudinary | Secure HTTPS image delivery |
| Source repository | GitHub | https://github.com/boadu-comp/101436656_comp3123_assignment2_reactjs |

### Backend Deployment (Render)

The Render web service is connected to the GitHub repository and uses these settings:

| Setting | Value |
| --- | --- |
| Root directory | `backend` |
| Build command | `npm ci` |
| Start command | `npm start` |
| Port | Render-provided `PORT` |
| Environment | `NODE_ENV=production` |

Required backend environment variables (values are configured privately in Render):

```dotenv
NODE_ENV=production
MONGODB_URI=YOUR_MONGODB_ATLAS_CONNECTION_STRING
JWT_SECRET=YOUR_RANDOM_JWT_SECRET
JWT_EXPIRES_IN=1h
CORS_ORIGIN=https://101436656-comp3123-assignment2-reac.vercel.app
CLOUDINARY_CLOUD_NAME=YOUR_CLOUD_NAME
CLOUDINARY_API_KEY=YOUR_API_KEY
CLOUDINARY_API_SECRET=YOUR_API_SECRET
```

Render injects `PORT`; there is no need to hardcode a production port. The free Render instance may spin down when inactive, so the first request after inactivity can be delayed.

### Frontend Deployment (Vercel)

Vercel deploys the React/Vite application from the same GitHub repository:

| Setting | Value |
| --- | --- |
| Root directory | `frontend` |
| Framework | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |
| Install command | `npm ci` |

Production frontend environment variable:

```dotenv
VITE_BACKEND_URL=https://comp3123-assignment2-api.onrender.com
```

`VITE_BACKEND_URL` contains only the backend's public URL. Private API keys, database credentials, and JWT signing secrets are never placed in frontend environment variables.

The `frontend/vercel.json` rewrite sends client-side routes to `index.html`, enabling direct visits to routes such as `/dashboard` and `/employees/:eid/edit`.

### Deployment Verification

The Render health endpoint returned `success: true` with `database: connected` in the production environment. The production Dashboard, employee search, authenticated CRUD operations, Cloudinary image uploads, replacement, and automatic cleanup were verified through the live application.

The tested backend and frontend deployment was built from GitHub commit `0713b6d` (`Use Cloudinary for persistent employee profile pictures`).
