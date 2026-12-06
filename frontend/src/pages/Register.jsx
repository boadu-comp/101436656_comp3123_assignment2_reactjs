import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

import {
  Alert,
  Button,
  Form,
  Spinner,
} from 'react-bootstrap';

function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] =
    useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    setError('');
    setSuccess('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      await axios.post(
        'http://localhost:3000/api/v1/user/signup',
        {
          username: username.trim(),
          email: email.trim(),
          password,
        }
      );

      setSuccess(
        'Account created successfully! You can now sign in.'
      );

      setUsername('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Registration failed. Please try again.'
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
            GET STARTED
          </span>

          <h2>
            A better way
            <br />
            to manage your team.
          </h2>

          <p>
            Create your account to start organizing
            employee information and managing your
            team's records.
          </p>

          <div className="ems-auth-benefits">
            <div>
              <span className="ems-auth-check">✓</span>
              Manage employee details
            </div>
            <div>
              <span className="ems-auth-check">✓</span>
              Upload employee profile pictures
            </div>
            <div>
              <span className="ems-auth-check">✓</span>
              Search and update records
            </div>
          </div>
        </div>

        <p className="ems-auth-promo-footer">
          COMP3123 · Assignment 2
        </p>
      </aside>

      <section
        className="ems-auth-panel"
        aria-labelledby="register-heading"
      >
        <div className="ems-auth-form-content">
          <span className="ems-auth-eyebrow">
            CREATE YOUR ACCOUNT
          </span>

          <h1 id="register-heading">
            Get started
          </h1>

          <p className="ems-auth-description">
            Set up your account to access the
            Employee Management System.
          </p>

          {error && (
            <Alert variant="danger" role="alert">
              {error}
            </Alert>
          )}

          {success && (
            <Alert variant="success" role="status">
              <div className="mb-2">
                {success}
              </div>

              <Link
                to="/login"
                className="fw-semibold"
              >
                Go to Login
              </Link>
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            <Form.Group
              className="mb-3"
              controlId="registerUsername"
            >
              <Form.Label>Username</Form.Label>

              <Form.Control
                type="text"
                placeholder="Choose a username"
                autoComplete="username"
                value={username}
                onChange={(event) =>
                  setUsername(event.target.value)
                }
                required
              />
            </Form.Group>

            <Form.Group
              className="mb-3"
              controlId="registerEmail"
            >
              <Form.Label>Email Address</Form.Label>

              <Form.Control
                type="email"
                placeholder="name@example.com"
                autoComplete="email"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                required
              />
            </Form.Group>

            <Form.Group
              className="mb-3"
              controlId="registerPassword"
            >
              <Form.Label>Password</Form.Label>

              <Form.Control
                type="password"
                placeholder="Create a password"
                autoComplete="new-password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                required
              />
            </Form.Group>

            <Form.Group
              className="mb-4"
              controlId="registerConfirmPassword"
            >
              <Form.Label>
                Confirm Password
              </Form.Label>

              <Form.Control
                type="password"
                placeholder="Confirm your password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(event.target.value)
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
                  Creating account...
                </>
              ) : (
                'Create Account'
              )}
            </Button>
          </Form>

          <p className="ems-auth-switch">
            Already have an account?{' '}
            <Link
              to="/login"
              className="fw-semibold"
            >
              Sign In
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}

export default Register;
