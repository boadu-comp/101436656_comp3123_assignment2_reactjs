import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

import {
  Alert,
  Button,
  Form,
  Spinner,
} from 'react-bootstrap';

function Login({ onLogin }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post(
        'http://localhost:3000/api/v1/user/login',
        {
          email: email.trim(),
          password,
        }
      );

      const token =
        response.data?.token ??
        response.data?.data?.token ??
        response.data?.access_token;

      if (typeof token !== 'string' || !token) {
        throw new Error(
          'Login succeeded, but no JWT was found in the response.'
        );
      }

      sessionStorage.setItem('authToken', token);
      onLogin(token);
      setPassword('');

      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to sign in. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="ems-auth-layout">
      <aside className="ems-auth-promo">
        <div className="ems-auth-promo-brand">
          <span className="ems-auth-promo-mark">
            EM
          </span>
          <span>TEAM WORKSPACE</span>
        </div>

        <div className="ems-auth-promo-content">
          <span className="ems-auth-promo-label">
            EMPLOYEE MANAGEMENT
          </span>

          <h2>
            Your team.
            <br />
            One organized workspace.
          </h2>

          <p>
            Manage employee records, access important
            information, and keep everything organized
            in one convenient place.
          </p>

          <div className="ems-auth-benefits">
            <div>
              <span className="ems-auth-check">✓</span>
              Secure account access
            </div>
            <div>
              <span className="ems-auth-check">✓</span>
              Employee records and profiles
            </div>
            <div>
              <span className="ems-auth-check">✓</span>
              Simple employee search
            </div>
          </div>
        </div>

        <p className="ems-auth-promo-footer">
          COMP3123 · Assignment 2
        </p>
      </aside>

      <section
        className="ems-auth-panel"
        aria-labelledby="login-heading"
      >
        <div className="ems-auth-form-content">
          <span className="ems-auth-eyebrow">
            WELCOME BACK
          </span>

          <h1 id="login-heading">
            Sign in to your account
          </h1>

          <p className="ems-auth-description">
            Enter your credentials to access your
            employee dashboard.
          </p>

          {error && (
            <Alert variant="danger" role="alert">
              {error}
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            <Form.Group
              className="mb-3"
              controlId="loginEmail"
            >
              <Form.Label>Email Address</Form.Label>

              <Form.Control
                type="email"
                placeholder="name@example.com"
                autoComplete="username"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                required
              />
            </Form.Group>

            <Form.Group
              className="mb-4"
              controlId="loginPassword"
            >
              <Form.Label>Password</Form.Label>

              <Form.Control
                type="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                required
              />
            </Form.Group>

            <Button
              type="submit"
              variant="primary"
              className="ems-auth-submit w-100"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Spinner
                    as="span"
                    animation="border"
                    size="sm"
                    className="me-2"
                  />
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </Button>
          </Form>

          <div className="ems-auth-divider">
            <span>New to Employee Management?</span>
          </div>

          <Button
            as={Link}
            to="/register"
            variant="outline-primary"
            className="ems-auth-secondary w-100"
          >
            Create an Account
          </Button>

          <p className="ems-auth-security-note">
            Your employee records are protected
            by account-based access controls.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Login;
