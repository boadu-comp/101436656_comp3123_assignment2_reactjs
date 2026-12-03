
const Employee = require('../models/Employee');
const ApiError = require('../utils/ApiError');
const logger = require('../utils/logger');

const {
  pickEmployeeFields,
  isEmployeeOwner
} = require('../utils/employeeFields');

const {
  saveProfilePicture,
  removeProfilePicture
} = require('../utils/profilePictures');

// Verify employee ownership before allowing changes.
async function getEmployeeWithOwnershipCheck(employeeId, ownerId) {
  const employee = await Employee.findById(employeeId);

  if (!employee) {
    throw new ApiError(404, 'Employee not found');
  }

  if (!isEmployeeOwner(employee.user, ownerId)) {
    logger.warn('Employee authorization rejected', {
      userId: ownerId
    });

    throw new ApiError(
      403,
      'You cannot access an employee owned by another user'
    );
  }

  return employee;
}

// Remove an image without breaking a completed database operation.
async function cleanupPicture(picturePath) {
  if (!picturePath) return;

  try {
    await removeProfilePicture(picturePath);
  } catch (error) {
    logger.warn('Profile picture cleanup failed', {
      code: error.code || 'UNKNOWN'
    });
  }
}

// Escape special characters in search input.
function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Search employees owned by the authenticated user.
async function searchEmployees(req, res) {
  const filter = {
    user: req.user.id
  };

  if (req.query.department) {
    filter.department = new RegExp(
      escapeRegex(req.query.department),
      'i'
    );
  }

  if (req.query.position) {
    filter.position = new RegExp(
      escapeRegex(req.query.position),
      'i'
    );
  }

  const employees = await Employee.find(filter)
    .sort({ created_at: -1 });

  res.status(200).json({
    success: true,
    count: employees.length,
    data: employees
  });
}

// List employees belonging to the current user.
async function listEmployees(req, res) {
  const employees = await Employee.find({
    user: req.user.id
  }).sort({ created_at: -1 });

  res.status(200).json({
    success: true,
    count: employees.length,
    data: employees
  });
}

// Create an employee with an optional profile picture.
async function createEmployee(req, res) {
  let newPicture = null;

  try {
    if (req.file) {
      newPicture = await saveProfilePicture(req.file);
    }

    const employee = await Employee.create({
      ...pickEmployeeFields(req.body),
      ...(newPicture ? { profile_picture: newPicture } : {}),
      user: req.user.id
    });

    logger.info('Employee created', {
      employeeId: employee.id,
      userId: req.user.id
    });

    res.status(201).json({
      success: true,
      message: 'Employee created',
      data: employee
    });
  } catch (error) {
    await cleanupPicture(newPicture);
    throw error;
  }
}

// Get one employee after checking ownership.
async function getEmployee(req, res) {
  const employee = await getEmployeeWithOwnershipCheck(
    req.params.eid,
    req.user.id
  );

  res.status(200).json({
    success: true,
    data: employee
  });
}

// Update employee fields and optionally replace the picture.
async function updateEmployee(req, res) {
  // Check ownership before saving any uploaded file.
  const employee = await getEmployeeWithOwnershipCheck(
    req.params.eid,
    req.user.id
  );

  const oldPicture = employee.profile_picture;
  let newPicture = null;
  let updated;

  try {
    if (req.file) {
      newPicture = await saveProfilePicture(req.file);
    }

    employee.set(pickEmployeeFields(req.body));

    if (newPicture) {
      employee.profile_picture = newPicture;
    }

    updated = await employee.save();
  } catch (error) {
    await cleanupPicture(newPicture);
    throw error;
  }

  // Remove the previous picture only after a successful update.
  if (newPicture && oldPicture) {
    await cleanupPicture(oldPicture);
  }

  logger.info('Employee updated', {
    employeeId: employee.id,
    userId: req.user.id
  });

  res.status(200).json({
    success: true,
    message: 'Employee updated',
    data: updated
  });
}

// Delete an employee and remove its profile picture.
async function deleteEmployee(req, res) {
  const employee = await getEmployeeWithOwnershipCheck(
    req.query.eid,
    req.user.id
  );

  const result = await Employee.deleteOne({
    _id: employee.id,
    user: req.user.id
  });

  if (result.deletedCount !== 1) {
    throw new ApiError(404, 'Employee not found');
  }

  await cleanupPicture(employee.profile_picture);

  logger.info('Employee deleted', {
    employeeId: employee.id,
    userId: req.user.id
  });

  res.status(204).end();
}

module.exports = {
  listEmployees,
  searchEmployees,
  createEmployee,
  getEmployee,
  updateEmployee,
  deleteEmployee
};
