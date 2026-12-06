import { getProfilePictureUrl } from '../services/config.js';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

import { Link, useLocation } from 'react-router-dom';

import {
  Alert,
  Badge,
  Button,
  Card,
  Col,
  Form,
  Modal,
  Row,
  Spinner,
  Table,
} from 'react-bootstrap';

import api from '../services/api.js';


function Dashboard({ onUnauthorized }) {
  const location = useLocation();

  const [employees, setEmployees] = useState([]);
  const [department, setDepartment] = useState('');
  const [position, setPosition] = useState('');
  const [isFiltered, setIsFiltered] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState(
    () => location.state?.message || ''
  );

  const [employeeToDelete, setEmployeeToDelete] =
    useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const requestRef = useRef(null);

  const departmentCount = new Set(
    employees
      .map((employee) => employee.department?.trim())
      .filter(Boolean)
  ).size;

  const photoCount = employees.filter(
    (employee) => Boolean(employee.profile_picture)
  ).length;

  const loadEmployees = useCallback(
    async (filters = {}) => {
      requestRef.current?.abort();

      const controller = new AbortController();
      requestRef.current = controller;

      try {
        const hasFilters = Object.keys(filters).length > 0;

        const response = hasFilters
          ? await api.get('/emp/employees/search', {
              params: filters,
              signal: controller.signal,
            })
          : await api.get('/emp/employees', {
              signal: controller.signal,
            });

        if (!Array.isArray(response.data?.data)) {
          throw new Error(
            'Unexpected employee response format.'
          );
        }

        if (!controller.signal.aborted) {
          setEmployees(response.data.data);
        }
      } catch (err) {
        if (controller.signal.aborted) return;

        if (err.response?.status === 401) {
          onUnauthorized();
          return;
        }

        setError(
          err.response?.data?.message ||
          err.message ||
          'Unable to load employees.'
        );
      } finally {
        if (requestRef.current === controller) {
          requestRef.current = null;

          if (!controller.signal.aborted) {
            setLoading(false);
          }
        }
      }
    },
    [onUnauthorized]
  );

  // Initial API request. State updates happen
  // asynchronously when the request finishes.
  useEffect(() => {
    const controller = new AbortController();
    requestRef.current = controller;

    api.get('/emp/employees', {
      signal: controller.signal,
    })
      .then((response) => {
        if (!Array.isArray(response.data?.data)) {
          throw new Error(
            'Unexpected employee response format.'
          );
        }

        if (!controller.signal.aborted) {
          setEmployees(response.data.data);
        }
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
          'Unable to load employees.'
        );
      })
      .finally(() => {
        if (requestRef.current === controller) {
          requestRef.current = null;

          if (!controller.signal.aborted) {
            setLoading(false);
          }
        }
      });

    return () => {
      controller.abort();
    };
  }, [onUnauthorized]);

  function handleSearch(event) {
    event.preventDefault();

    const searchDepartment = department.trim();
    const searchPosition = position.trim();

    if (!searchDepartment && !searchPosition) {
      setError('Enter a department or position to search.');
      return;
    }

    const filters = {};

    if (searchDepartment) {
      filters.department = searchDepartment;
    }

    if (searchPosition) {
      filters.position = searchPosition;
    }

    setIsFiltered(true);
    setFeedback('');
    setLoading(true);
    setError('');

    loadEmployees(filters);
  }

  function handleClear() {
    setDepartment('');
    setPosition('');
    setIsFiltered(false);
    setFeedback('');
    setLoading(true);
    setError('');

    loadEmployees();
  }

  function openDeleteModal(employee) {
    setEmployeeToDelete(employee);
    setDeleteError('');
  }

  function closeDeleteModal() {
    if (deleting) return;

    setEmployeeToDelete(null);
    setDeleteError('');
  }

  async function handleDelete() {
    if (!employeeToDelete || deleting) return;

    setDeleting(true);
    setDeleteError('');

    try {
      await api.delete('/emp/employees', {
        params: {
          eid: employeeToDelete._id,
        },
      });

      setEmployees((previous) =>
        previous.filter(
          (employee) =>
            employee._id !== employeeToDelete._id
        )
      );

      setFeedback('Employee deleted successfully.');
      setEmployeeToDelete(null);
    } catch (err) {
      if (err.response?.status === 401) {
        setEmployeeToDelete(null);
        onUnauthorized();
        return;
      }

      setDeleteError(
        err.response?.data?.message ||
        err.message ||
        'Unable to delete employee.'
      );
    } finally {
      setDeleting(false);
    }
  }

  return (
    <>
      <header className="ems-dashboard-heading">
        <div>
          <p className="ems-section-eyebrow">
            OVERVIEW
          </p>

          <h1>Employee Dashboard</h1>

          <p className="text-muted mb-0">
            Manage your team and keep employee
            information organized.
          </p>
        </div>

        <Button
          as={Link}
          to="/employees/new"
          variant="primary"
          className="ems-heading-action"
        >
          + Add Employee
        </Button>
      </header>

      {feedback && (
        <Alert
          variant="success"
          dismissible
          onClose={() => setFeedback('')}
          className="mb-4"
        >
          {feedback}
        </Alert>
      )}

      <section
        className="ems-summary-grid"
        aria-label="Employee summary"
      >
        <div className="ems-summary-card">
          <div className="ems-summary-top">
            <span className="ems-summary-label">
              {isFiltered
                ? 'MATCHING EMPLOYEES'
                : 'MY EMPLOYEES'}
            </span>

            <span className="ems-summary-icon">
              01
            </span>
          </div>

          <div className="ems-summary-value">
            {loading ? '...' : employees.length}
          </div>

          <p>
            {isFiltered
              ? 'Employees matching your search'
              : 'Employee records in your account'}
          </p>
        </div>

        <div className="ems-summary-card">
          <div className="ems-summary-top">
            <span className="ems-summary-label">
              DEPARTMENTS
            </span>

            <span className="ems-summary-icon">
              02
            </span>
          </div>

          <div className="ems-summary-value">
            {loading ? '...' : departmentCount}
          </div>

          <p>
            Departments represented in the results
          </p>
        </div>

        <div className="ems-summary-card">
          <div className="ems-summary-top">
            <span className="ems-summary-label">
              PROFILE PHOTOS
            </span>

            <span className="ems-summary-icon">
              03
            </span>
          </div>

          <div className="ems-summary-value">
            {loading ? '...' : photoCount}
          </div>

          <p>
            Employees with profile pictures
          </p>
        </div>
      </section>

      <Card className="ems-directory-card shadow-sm">
        <Card.Body className="p-4">
          <div className="ems-directory-heading">
            <div>
              <h4 className="mb-1">
                Employee Directory
              </h4>

              <p className="text-muted mb-0">
                Browse, search, and manage employee records.
              </p>
            </div>

            <Badge bg="primary" className="ems-count-badge">
              {loading ? 'Loading' : employees.length}{' '}
              {employees.length === 1
                ? 'Employee'
                : 'Employees'}
            </Badge>
          </div>

          <div className="ems-search-panel">
            <div className="ems-search-heading">
              <strong>Search Employees</strong>

              <span>
                Filter by department, position, or both
              </span>
            </div>

            <Form onSubmit={handleSearch}>
              <Row className="g-3 align-items-end">
                <Col lg={5}>
                  <Form.Group controlId="searchDepartment">
                    <Form.Label>
                      Department
                    </Form.Label>

                    <Form.Control
                      type="text"
                      placeholder="e.g. Engineering"
                      value={department}
                      onChange={(event) =>
                        setDepartment(event.target.value)
                      }
                      maxLength={100}
                    />
                  </Form.Group>
                </Col>

                <Col lg={5}>
                  <Form.Group controlId="searchPosition">
                    <Form.Label>
                      Position
                    </Form.Label>

                    <Form.Control
                      type="text"
                      placeholder="e.g. Developer"
                      value={position}
                      onChange={(event) =>
                        setPosition(event.target.value)
                      }
                      maxLength={100}
                    />
                  </Form.Group>
                </Col>

                <Col lg={2}>
                  <div className="d-flex gap-2">
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={loading}
                    >
                      Search
                    </Button>

                    <Button
                      type="button"
                      variant="outline-secondary"
                      onClick={handleClear}
                      disabled={loading}
                    >
                      Clear
                    </Button>
                  </div>
                </Col>
              </Row>
            </Form>
          </div>

          {loading && (
            <div className="text-center py-5">
              <Spinner
                animation="border"
                variant="primary"
              />

              <p className="text-muted mt-3 mb-0">
                Loading employee records...
              </p>
            </div>
          )}

          {error && (
            <Alert variant="danger">
              {error}
            </Alert>
          )}

          {!loading &&
            !error &&
            employees.length === 0 && (
              <div className="ems-empty-state">
                <div className="ems-empty-symbol">
                  0
                </div>

                <h5>
                  {isFiltered
                    ? 'No matching employees'
                    : 'No employees yet'}
                </h5>

                <p>
                  {isFiltered
                    ? 'Try another department or position, or clear your filters.'
                    : 'Add your first employee to start building your directory.'}
                </p>

                {isFiltered ? (
                  <Button
                    variant="outline-primary"
                    onClick={handleClear}
                  >
                    Clear Filters
                  </Button>
                ) : (
                  <Button
                    as={Link}
                    to="/employees/new"
                    variant="primary"
                  >
                    Add Employee
                  </Button>
                )}
              </div>
            )}

          {!loading &&
            !error &&
            employees.length > 0 && (
              <div className="ems-table-container">
                <Table
                  responsive
                  hover
                  className="ems-employee-table align-middle mb-0"
                >
                  <thead>
                    <tr>
                      <th>Photo</th>
                      <th>Employee</th>
                      <th>Email</th>
                      <th>Position</th>
                      <th>Department</th>
                      <th>Salary</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {employees.map((employee) => (
                      <tr key={employee._id}>
                        <td>
                          {employee.profile_picture ? (
                            <img
                              className="ems-employee-avatar"
                              src={getProfilePictureUrl(employee.profile_picture)}
                              alt={`${employee.first_name} ${employee.last_name}`}
                            />
                          ) : (
                            <span
                              className="ems-avatar-fallback"
                              aria-label="No profile picture"
                            >
                              {employee.first_name?.[0]}
                              {employee.last_name?.[0]}
                            </span>
                          )}
                        </td>

                        <td>
                          <span className="ems-employee-name">
                            {employee.first_name}{' '}
                            {employee.last_name}
                          </span>
                        </td>

                        <td>{employee.email}</td>

                        <td>{employee.position}</td>

                        <td>
                          <span className="ems-department-chip">
                            {employee.department || 'N/A'}
                          </span>
                        </td>

                        <td>
                          {typeof employee.salary === 'number'
                            ? employee.salary.toLocaleString()
                            : 'N/A'}
                        </td>

                        <td>
                          <div className="d-flex gap-2">
                            <Button
                              as={Link}
                              to={`/employees/${employee._id}/edit`}
                              variant="outline-primary"
                              size="sm"
                            >
                              Edit
                            </Button>

                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() =>
                                openDeleteModal(employee)
                              }
                            >
                              Delete
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            )}
        </Card.Body>
      </Card>

      <Modal
        show={Boolean(employeeToDelete)}
        onHide={closeDeleteModal}
        centered
        backdrop={deleting ? 'static' : true}
        keyboard={!deleting}
      >
        <Modal.Header closeButton={!deleting}>
          <Modal.Title>
            Confirm Employee Deletion
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <p>
            Are you sure you want to delete{' '}
            <strong>
              {employeeToDelete?.first_name}{' '}
              {employeeToDelete?.last_name}
            </strong>
            ?
          </p>

          <Alert variant="warning" className="mb-0">
            This action cannot be undone.
            The employee record and associated
            profile picture will be deleted.
          </Alert>

          {deleteError && (
            <Alert variant="danger" className="mt-3">
              {deleteError}
            </Alert>
          )}
        </Modal.Body>

        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={closeDeleteModal}
            disabled={deleting}
          >
            Cancel
          </Button>

          <Button
            variant="danger"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? (
              <>
                <Spinner
                  animation="border"
                  size="sm"
                  className="me-2"
                />
                Deleting...
              </>
            ) : (
              'Yes, Delete Employee'
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default Dashboard;
