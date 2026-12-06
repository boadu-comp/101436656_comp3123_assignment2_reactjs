import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import {
  Alert,
  Button,
  Card,
  Col,
  Form,
  Row,
  Spinner,
} from 'react-bootstrap';

import api from '../services/api.js';

const MAX_FILE_SIZE = 2 * 1024 * 1024;

const ALLOWED_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
];

const INITIAL_FORM = {
  first_name: '',
  last_name: '',
  email: '',
  position: '',
  department: '',
  salary: '',
  date_of_joining: '',
};

function CreateEmployee({ onUnauthorized }) {
  const navigate = useNavigate();

  const [form, setForm] = useState(INITIAL_FORM);
  const [picture, setPicture] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    if (
      !Number.isFinite(Number(form.salary)) ||
      Number(form.salary) <= 0
    ) {
      setError('Enter a valid salary greater than zero.');
      return;
    }

    if (picture) {
      if (!ALLOWED_TYPES.includes(picture.type)) {
        setError('Use a JPEG, PNG, or WebP image.');
        return;
      }

      if (picture.size > MAX_FILE_SIZE) {
        setError('Profile picture must not exceed 2 MB.');
        return;
      }
    }

    setLoading(true);

    try {
      const data = new FormData();

      for (const [key, value] of Object.entries(form)) {
        if (key !== 'department' || value.trim()) {
          data.append(key, value.trim());
        }
      }

      if (picture) {
        data.append('profile_picture', picture);
      }

      await api.post('/emp/employees', data);

      navigate('/dashboard', {
        replace: true,
        state: {
          message: 'Employee created successfully.',
        },
      });
    } catch (err) {
      if (err.response?.status === 401) {
        onUnauthorized();
        return;
      }

      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to create employee.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="ems-record-page">
      <header className="ems-record-heading">
        <div>
          <p className="ems-section-eyebrow">
            EMPLOYEE RECORDS
          </p>

          <h1>Add New Employee</h1>

          <p className="text-muted mb-0">
            Create a new employee record for your team.
          </p>
        </div>

        <Button
          as={Link}
          to="/dashboard"
          variant="outline-secondary"
        >
          Back to Dashboard
        </Button>
      </header>

      <Card className="ems-form-card shadow-sm">
        <Card.Body className="p-4">
          <div className="ems-form-intro">
            <div className="ems-form-icon">
              +
            </div>

            <div>
              <h2>Employee Information</h2>

              <p>
                Complete the details below to add an
                employee to your directory.
              </p>
            </div>
          </div>

          {error && (
            <Alert variant="danger" role="alert">
              {error}
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            <section className="ems-form-section">
              <div className="ems-form-section-heading">
                <span className="ems-form-step">01</span>

                <div>
                  <h3>Personal Details</h3>

                  <p>
                    Basic information used to identify
                    the employee.
                  </p>
                </div>
              </div>

              <Row className="g-3">
                <Col md={6}>
                  <Form.Group controlId="createFirstName">
                    <Form.Label>First Name</Form.Label>

                    <Form.Control
                      name="first_name"
                      value={form.first_name}
                      onChange={handleChange}
                      placeholder="Enter first name"
                      maxLength={100}
                      required
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group controlId="createLastName">
                    <Form.Label>Last Name</Form.Label>

                    <Form.Control
                      name="last_name"
                      value={form.last_name}
                      onChange={handleChange}
                      placeholder="Enter last name"
                      maxLength={100}
                      required
                    />
                  </Form.Group>
                </Col>

                <Col md={12}>
                  <Form.Group controlId="createEmail">
                    <Form.Label>Email Address</Form.Label>

                    <Form.Control
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="employee@example.com"
                      required
                    />
                  </Form.Group>
                </Col>
              </Row>
            </section>

            <section className="ems-form-section">
              <div className="ems-form-section-heading">
                <span className="ems-form-step">02</span>

                <div>
                  <h3>Employment Details</h3>

                  <p>
                    Position, department, compensation,
                    and joining date.
                  </p>
                </div>
              </div>

              <Row className="g-3">
                <Col md={6}>
                  <Form.Group controlId="createPosition">
                    <Form.Label>Position</Form.Label>

                    <Form.Control
                      name="position"
                      value={form.position}
                      onChange={handleChange}
                      placeholder="e.g. Software Developer"
                      required
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group controlId="createDepartment">
                    <Form.Label>
                      Department
                      <span className="ems-optional">
                        Optional
                      </span>
                    </Form.Label>

                    <Form.Control
                      name="department"
                      value={form.department}
                      onChange={handleChange}
                      placeholder="e.g. Engineering"
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group controlId="createSalary">
                    <Form.Label>Salary</Form.Label>

                    <Form.Control
                      type="number"
                      name="salary"
                      value={form.salary}
                      onChange={handleChange}
                      placeholder="e.g. 75000"
                      min="0.01"
                      step="0.01"
                      required
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group controlId="createJoiningDate">
                    <Form.Label>
                      Date of Joining
                    </Form.Label>

                    <Form.Control
                      type="date"
                      name="date_of_joining"
                      value={form.date_of_joining}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                </Col>
              </Row>
            </section>

            <section className="ems-form-section">
              <div className="ems-form-section-heading">
                <span className="ems-form-step">03</span>

                <div>
                  <h3>Profile Picture</h3>

                  <p>
                    Add an optional photograph to
                    personalize the employee record.
                  </p>
                </div>
              </div>

              <div className="ems-upload-panel">
                <div className="ems-upload-icon">
                  IMG
                </div>

                <div className="ems-upload-content">
                  <Form.Group controlId="createPicture">
                    <Form.Label>
                      Choose a Profile Picture
                    </Form.Label>

                    <Form.Control
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(event) =>
                        setPicture(
                          event.target.files?.[0] || null
                        )
                      }
                    />

                    <Form.Text>
                      JPEG, PNG, or WebP. Maximum file
                      size: 2 MB.
                    </Form.Text>

                    {picture && (
                      <p className="ems-selected-file">
                        Selected: {picture.name}
                      </p>
                    )}
                  </Form.Group>
                </div>
              </div>
            </section>

            <div className="ems-form-actions">
              <p>
                Please review the information before saving.
              </p>

              <div className="ems-form-buttons">
                <Button
                  as={Link}
                  to="/dashboard"
                  variant="outline-secondary"
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  variant="primary"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Spinner
                        animation="border"
                        size="sm"
                        className="me-2"
                      />
                      Saving...
                    </>
                  ) : (
                    'Save Employee'
                  )}
                </Button>
              </div>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}

export default CreateEmployee;
