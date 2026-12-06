import { getProfilePictureUrl } from '../services/config.js';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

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

function EditEmployee({ onUnauthorized }) {
  const { eid } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(INITIAL_FORM);
  const [currentPicture, setCurrentPicture] = useState(null);
  const [newPicture, setNewPicture] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    api.get(`/emp/employees/${eid}`, {
      signal: controller.signal,
    })
      .then((response) => {
        const employee = response.data?.data;

        if (!employee?._id) {
          throw new Error('Employee record not found.');
        }

        if (controller.signal.aborted) return;

        setForm({
          first_name: employee.first_name || '',
          last_name: employee.last_name || '',
          email: employee.email || '',
          position: employee.position || '',
          department: employee.department || '',
          salary: String(employee.salary ?? ''),
          date_of_joining:
            employee.date_of_joining?.slice(0, 10) || '',
        });

        setCurrentPicture(employee.profile_picture || null);
        setLoaded(true);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;

        if (err.response?.status === 401) {
          onUnauthorized();
          return;
        }

        setError(
          err.response?.data?.message ||
          err.message ||
          'Unable to load employee.'
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [eid, onUnauthorized]);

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
      setError('Enter a salary greater than zero.');
      return;
    }

    if (newPicture) {
      if (!ALLOWED_TYPES.includes(newPicture.type)) {
        setError('Use a JPEG, PNG, or WebP image.');
        return;
      }

      if (newPicture.size > MAX_FILE_SIZE) {
        setError('Profile picture must not exceed 2 MB.');
        return;
      }
    }

    setSaving(true);

    try {
      const data = new FormData();

      for (const [key, value] of Object.entries(form)) {
        data.append(key, value.trim());
      }

      if (newPicture) {
        data.append('profile_picture', newPicture);
      }

      await api.put(`/emp/employees/${eid}`, data);

      navigate('/dashboard', {
        replace: true,
        state: {
          message: 'Employee updated successfully.',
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
        'Unable to update employee.'
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="ems-record-loading">
        <Spinner animation="border" variant="primary" />
        <p>Loading employee information...</p>
      </div>
    );
  }

  if (!loaded) {
    return (
      <Card className="ems-form-card shadow-sm mx-auto">
        <Card.Body className="p-4">
          <h2>Unable to Edit Employee</h2>

          {error && (
            <Alert variant="danger">
              {error}
            </Alert>
          )}

          <Button
            as={Link}
            to="/dashboard"
            variant="outline-secondary"
          >
            Back to Dashboard
          </Button>
        </Card.Body>
      </Card>
    );
  }

  return (
    <div className="ems-record-page">
      <header className="ems-record-heading">
        <div>
          <p className="ems-section-eyebrow">
            EMPLOYEE RECORDS
          </p>

          <h1>Edit Employee</h1>

          <p className="text-muted mb-0">
            Update employee details and profile information.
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
              EM
            </div>

            <div>
              <h2>
                {form.first_name} {form.last_name}
              </h2>

              <p>
                Edit the information below and save
                your changes.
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
                    Update the employee's name and
                    contact information.
                  </p>
                </div>
              </div>

              <Row className="g-3">
                <Col md={6}>
                  <Form.Group controlId="editFirstName">
                    <Form.Label>First Name</Form.Label>

                    <Form.Control
                      name="first_name"
                      value={form.first_name}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group controlId="editLastName">
                    <Form.Label>Last Name</Form.Label>

                    <Form.Control
                      name="last_name"
                      value={form.last_name}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                </Col>

                <Col md={12}>
                  <Form.Group controlId="editEmail">
                    <Form.Label>Email Address</Form.Label>

                    <Form.Control
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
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
                    Update the role, department,
                    salary, or joining date.
                  </p>
                </div>
              </div>

              <Row className="g-3">
                <Col md={6}>
                  <Form.Group controlId="editPosition">
                    <Form.Label>Position</Form.Label>

                    <Form.Control
                      name="position"
                      value={form.position}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group controlId="editDepartment">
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
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group controlId="editSalary">
                    <Form.Label>Salary</Form.Label>

                    <Form.Control
                      type="number"
                      name="salary"
                      value={form.salary}
                      onChange={handleChange}
                      min="0.01"
                      step="0.01"
                      required
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group controlId="editJoiningDate">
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
                    Keep the current photo or upload
                    a replacement.
                  </p>
                </div>
              </div>

              <div className="ems-upload-panel">
                {currentPicture ? (
                 <img
                    className="ems-current-photo"
                    src={getProfilePictureUrl(currentPicture)}
                    alt="Current employee profile"
                />
                ) : (
                  <div className="ems-upload-icon">
                    IMG
                  </div>
                )}

                <div className="ems-upload-content">
                  <Form.Group controlId="editProfilePicture">
                    <Form.Label>
                      Replace Profile Picture
                    </Form.Label>

                    <Form.Control
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(event) =>
                        setNewPicture(
                          event.target.files?.[0] || null
                        )
                      }
                    />

                    <Form.Text>
                      Leave empty to keep the existing photo.
                      JPEG, PNG, or WebP. Maximum 2 MB.
                    </Form.Text>

                    {newPicture && (
                      <p className="ems-selected-file">
                        Selected: {newPicture.name}
                      </p>
                    )}
                  </Form.Group>
                </div>
              </div>
            </section>

            <div className="ems-form-actions">
              <p>
                Your changes will be saved to the
                employee record.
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
                  disabled={saving}
                >
                  {saving ? (
                    <>
                      <Spinner
                        animation="border"
                        size="sm"
                        className="me-2"
                      />
                      Saving...
                    </>
                  ) : (
                    'Save Changes'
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

export default EditEmployee;
