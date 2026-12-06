
# Employee Management System - React Frontend

**Course:** COMP3123 Full Stack Development
**Assignment:** Assignment 2, React Frontend and MERN Integration
**Student ID:** 101436656

**GitHub Repository:**
https://github.com/boadu-comp/101436656_comp3123_assignment2_reactjs

## 1. Overview

This directory contains the React frontend for the Employee Management System.

The application provides a responsive interface for registering users, logging in, searching for employees, and managing employee records.

It communicates with the Node.js and Express backend using Axios. MongoDB connections and database operations are performed exclusively by the backend.

The frontend is part of a full-stack MERN application developed for COMP3123 Assignment 2.

For complete project documentation, see the [main README](../README.md).

## 2. Technologies

| Technology | Purpose |
| --- | --- |
| React | User interface development |
| Vite | Development server and production builds |
| JavaScript and JSX | Application logic and components |
| React Router | Client-side navigation |
| Axios | Communication with the REST API |
| React Bootstrap | UI components and forms |
| Bootstrap 5 | Responsive layout and components |
| Custom CSS | Application theme and styling |
| ESLint | Code quality checks |

## 3. Features

### Authentication

- User registration
- User login
- JWT-based authentication
- Protected dashboard and employee routes
- Logout functionality
- Redirect to login when authentication is required

The JWT is stored in browser sessionStorage.

Authenticated API requests include the token in the Authorization header.

### Employee Dashboard

The Dashboard displays employee records belonging to the authenticated user.

It includes:

- Employee directory
- Employee profile pictures
- Employee names and email addresses
- Positions and departments
- Salaries
- Edit and Delete actions
- Employee summary cards

The summary cards display the number of employees, departments represented in the current results, and employees with profile pictures.

### Employee Search

Users can search for employees by:

- Department
- Position
- Department and position together

The frontend sends search parameters to the backend API using Axios.

Search results are case-insensitive and restricted to the authenticated user's employees by the backend.

### Employee Management

The frontend supports:

- Creating employees
- Viewing employee records
- Updating employee information
- Deleting employees
- Confirming deletion before sending the API request

After successful operations, the application displays feedback messages.

### Profile Pictures

Users can upload an optional employee profile picture when creating an employee.

They can also replace an existing picture when editing an employee.

Supported file types:

- JPEG
- PNG
- WebP

Maximum file size: 2 MB.

The frontend validates the selected file before submission. The backend performs its own upload validation.

### Responsive Design

The application uses a navy, blue, and white theme.

The interface includes:

- Responsive navigation
- Modern Login and Registration pages
- Dashboard summary cards
- Styled employee search controls
- Employee directory table
- Redesigned Add and Edit Employee forms
- Confirmation dialog for deleting employees

The employee table supports horizontal scrolling on smaller screens.

## 4. Project Structure

```text
frontend/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── CreateEmployee.jsx
│   │   └── EditEmployee.jsx
│   ├── services/
│   │   └── api.js
│   ├── styles/
│   │   └── theme.css
│   ├── App.jsx
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 5. Installation

### Requirements

- Node.js and npm compatible with the project's dependencies
- The Assignment 2 Express backend
- Access to the configured MongoDB database through the backend

### Install Dependencies

From the frontend directory:

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

The frontend runs locally at:

http://localhost:5173

Open this URL in your browser.

The backend must also be running for authentication and employee management features to work.

## 6. Backend Integration

The frontend communicates with the Express backend running locally at:

http://localhost:3000

Axios sends HTTP requests to the backend REST API.

The Axios service is located in:

```text
src/services/api.js
```

The frontend uses the following API endpoints:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/v1/user/signup` | Register user |
| POST | `/api/v1/user/login` | Login |
| GET | `/api/v1/emp/employees` | Retrieve employees |
| GET | `/api/v1/emp/employees/search` | Search employees |
| GET | `/api/v1/emp/employees/:eid` | Retrieve one employee |
| POST | `/api/v1/emp/employees` | Create employee |
| PUT | `/api/v1/emp/employees/:eid` | Update employee |
| DELETE | `/api/v1/emp/employees?eid=ID` | Delete employee |

The DELETE endpoint requires the employee ID in the `eid` query parameter.

### Authentication Flow

1. The user submits their credentials on the Login page.
2. The backend verifies the credentials.
3. The backend returns a JWT.
4. The frontend stores the token in sessionStorage.
5. Axios attaches the token to protected requests.
6. React Router restricts access to protected pages.
7. The backend verifies the JWT and checks employee ownership.

The frontend does not determine which employee records the user is authorized to access. Authorization is enforced by the backend.

### CORS

During local development, the backend allows requests from:

```text
http://localhost:5173
```

The backend CORS configuration must be updated when deploying the frontend to a different origin.

## 7. Application Pages

| Route | Component | Description |
| --- | --- | --- |
| `/` | Home | Application introduction |
| `/login` | Login | User authentication |
| `/register` | Register | Account registration |
| `/dashboard` | Dashboard | Employee directory and search |
| `/employees/new` | CreateEmployee | Create an employee |
| `/employees/:eid/edit` | EditEmployee | Edit employee information |

The Dashboard, Create Employee, and Edit Employee routes require authentication.

## 8. Form Validation

The frontend uses HTML form validation and JavaScript checks.

Validation includes:

- Required employee fields
- Valid email input
- Positive salary
- Required joining date
- Password confirmation during registration
- Supported profile picture formats
- Maximum profile picture size of 2 MB

The backend independently validates submitted data.

If a request fails, the application displays an error message returned by the API when available.

## 9. Testing

### Run ESLint

```bash
npm run lint
```

This checks the frontend source code for linting errors.

### Create a Production Build

```bash
npm run build
```

This generates the optimized production application in:

```text
dist/
```

The `dist/` folder is excluded from Git.

### Preview the Production Build

```bash
npm run preview
```

Open the URL displayed by Vite to preview the built application locally.

### Manual Testing

The following frontend features were tested during development:

| Test | Result |
| --- | --- |
| Registration | Passed |
| Login | Passed |
| Logout | Passed |
| Protected Dashboard | Passed |
| Employee listing | Passed |
| Department search | Passed |
| Position search | Passed |
| Search with no matches | Passed |
| Add Employee | Passed |
| Edit Employee | Passed |
| Delete confirmation | Passed |
| Delete Employee | Passed |
| Profile picture display | Passed |
| Profile picture upload | Passed |

### Responsive Testing

The application was reviewed using Firefox Responsive Design Mode.

| Viewport | Result |
| --- | --- |
| Desktop: 1280 x 800 | Passed |
| Tablet: 768 x 1024 | Passed |
| Mobile: 375 x 812 | Passed |

The mobile employee directory supports horizontal table scrolling, allowing users to access all employee information and action buttons.

The latest local ESLint and Vite build checks completed successfully.

## 10. Design and Theme

The frontend uses a custom visual theme defined in:

```text
src/styles/theme.css
```

Primary design colours:

| Colour | Hex Value |
| --- | --- |
| Navy | `#17263D` |
| Blue | `#2563EB` |
| Background | `#F4F7FB` |
| White | `#FFFFFF` |
| Success Green | `#16A34A` |

The design provides consistent navigation, typography, cards, forms, buttons, alerts, and responsive layouts.

## 11. Deployment

The frontend has been tested locally and builds successfully for production.

Cloud deployment is not yet completed.

Before deploying, the API base URL and employee profile picture URLs must be configured to use the deployed backend instead of localhost.

The backend must also allow the deployed frontend origin through its CORS configuration.

The deployed frontend URL will be added after successful deployment and verification.

## 12. Security Notes

- Authentication uses JWTs issued by the backend.
- Protected routes require an authenticated frontend session.
- The JWT is stored in sessionStorage and cleared during logout.
- Backend requests include the JWT when authentication is required.
- The backend validates the token and enforces employee ownership.
- No MongoDB connection string or JWT signing secret is stored in frontend source code.
- Frontend validation is supplemented by backend validation.

## 13. Repository

GitHub:
https://github.com/boadu-comp/101436656_comp3123_assignment2_reactjs

For backend API documentation, see:

[Backend README](../backend/README.md)

For full project documentation, see:

[Main README](../README.md)

**Course:** COMP3123 Full Stack Development
**Assignment:** Assignment 2
**Student ID:** 101436656
