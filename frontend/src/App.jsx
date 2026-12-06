import { useCallback, useState } from 'react';

import {
  Routes,
  Route,
  Link,
  Navigate,
  useLocation,
  useNavigate,
} from 'react-router-dom';

import {
  Button,
  Container,
  Nav,
  Navbar,
} from 'react-bootstrap';

import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import CreateEmployee from './pages/CreateEmployee.jsx';
import EditEmployee from './pages/EditEmployee.jsx';

import './styles/theme.css';

function Home({ isAuthenticated }) {
  return (
    <>
      <section className="ems-hero">
        <span className="ems-hero-eyebrow">
          EMPLOYEE MANAGEMENT PLATFORM
        </span>

        <h1>
          Manage your team with clarity.
        </h1>

        <p>
          A streamlined workspace for managing employee
          records, tracking information, and keeping
          your team organized.
        </p>

        <div className="ems-hero-actions">
          {isAuthenticated ? (
            <Button
              as={Link}
              to="/dashboard"
              variant="primary"
            >
              Open Dashboard
            </Button>
          ) : (
            <>
              <Button
                as={Link}
                to="/login"
                variant="primary"
              >
                Get Started
              </Button>

              <Button
                as={Link}
                to="/register"
                variant="outline-light"
              >
                Create Account
              </Button>
            </>
          )}
        </div>
      </section>

      <section
        className="ems-feature-grid"
        aria-label="Platform features"
      >
        <article className="ems-feature-card">
          <div className="ems-feature-icon">
            01
          </div>

          <h3>Employee Directory</h3>

          <p>
            View and manage employee records,
            including contact details, departments,
            positions, and profile pictures.
          </p>
        </article>

        <article className="ems-feature-card">
          <div className="ems-feature-icon">
            02
          </div>

          <h3>Smart Search</h3>

          <p>
            Quickly find employees by department
            or position using flexible search
            filters.
          </p>
        </article>

        <article className="ems-feature-card">
          <div className="ems-feature-icon">
            03
          </div>

          <h3>Secure Access</h3>

          <p>
            Sign in with JWT authentication
            and manage employee records
            associated with your account.
          </p>
        </article>
      </section>
    </>
  );
}

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [token, setToken] = useState(() =>
    sessionStorage.getItem('authToken')
  );

  const isAuthenticated = Boolean(token);

  function handleLogin(newToken) {
    setToken(newToken);
  }

  const handleLogout = useCallback(() => {
    sessionStorage.removeItem('authToken');
    setToken(null);

    navigate('/login', {
      replace: true,
    });
  }, [navigate]);

  function isActive(path) {
    return location.pathname === path;
  }

  return (
    <>
      <Navbar
        expand="lg"
        data-bs-theme="dark"
        className="ems-navbar"
      >
        <Container fluid="xl">
          <Navbar.Brand
            as={Link}
            to={isAuthenticated ? '/dashboard' : '/'}
            className="ems-brand"
          >
            <span className="ems-logo-mark">
              EM
            </span>

            <span className="ems-brand-copy">
              <span className="ems-brand-title">
                Employee Management
              </span>

              <span className="ems-brand-subtitle">
                TEAM WORKSPACE
              </span>
            </span>
          </Navbar.Brand>

          <Navbar.Toggle
            aria-controls="main-navigation"
            aria-label="Toggle navigation"
          />

          <Navbar.Collapse id="main-navigation">
            <Nav className="ms-auto align-items-lg-center gap-lg-2">
              <Nav.Link
                as={Link}
                to="/"
                active={isActive('/')}
                className="ems-nav-link"
              >
                Home
              </Nav.Link>

              {isAuthenticated ? (
                <>
                  <Nav.Link
                    as={Link}
                    to="/dashboard"
                    active={isActive('/dashboard')}
                    className="ems-nav-link"
                  >
                    Dashboard
                  </Nav.Link>

                  <Nav.Link
                    as={Link}
                    to="/employees/new"
                    active={isActive('/employees/new')}
                    className="ems-nav-link"
                  >
                    Add Employee
                  </Nav.Link>

                  <Button
                    variant="outline-light"
                    size="sm"
                    className="ems-nav-action ms-lg-2"
                    onClick={handleLogout}
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Nav.Link
                    as={Link}
                    to="/login"
                    active={isActive('/login')}
                    className="ems-nav-link"
                  >
                    Login
                  </Nav.Link>

                  <Button
                    as={Link}
                    to="/register"
                    variant="primary"
                    className="ems-nav-action ms-lg-2"
                  >
                    Get Started
                  </Button>
                </>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container
        fluid="xl"
        className="ems-main"
      >
        <Routes>
          <Route
            path="/"
            element={
              <Home
                isAuthenticated={isAuthenticated}
              />
            }
          />

          <Route
            path="/login"
            element={
              isAuthenticated ? (
                <Navigate
                  to="/dashboard"
                  replace
                />
              ) : (
                <Login onLogin={handleLogin} />
              )
            }
          />

          <Route
            path="/register"
            element={
              isAuthenticated ? (
                <Navigate
                  to="/dashboard"
                  replace
                />
              ) : (
                <Register />
              )
            }
          />

          <Route
            path="/dashboard"
            element={
              isAuthenticated ? (
                <Dashboard
                  onUnauthorized={handleLogout}
                />
              ) : (
                <Navigate
                  to="/login"
                  replace
                />
              )
            }
          />

          <Route
            path="/employees/new"
            element={
              isAuthenticated ? (
                <CreateEmployee
                  onUnauthorized={handleLogout}
                />
              ) : (
                <Navigate
                  to="/login"
                  replace
                />
              )
            }
          />

          <Route
            path="/employees/:eid/edit"
            element={
              isAuthenticated ? (
                <EditEmployee
                  onUnauthorized={handleLogout}
                />
              ) : (
                <Navigate
                  to="/login"
                  replace
                />
              )
            }
          />

          <Route
            path="*"
            element={
              <Navigate to="/" replace />
            }
          />
        </Routes>
      </Container>
    </>
  );
}

export default App;
