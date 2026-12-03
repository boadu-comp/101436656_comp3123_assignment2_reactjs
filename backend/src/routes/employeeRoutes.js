const express = require('express');
const controller = require('../controllers/employeeController');
const authenticate = require('../middleware/authenticate');
const asyncHandler = require('../utils/asyncHandler');
const {
  uploadProfilePicture
} = require('../middleware/profileUpload');

const {
  validateRequest,
  createEmployeeValidation,
  updateEmployeeValidation,
  employeeParamValidation,
  deleteEmployeeQueryValidation,
  searchEmployeeValidation
} = require('../validators/requestValidators');

const router = express.Router();

// Every employee route requires authentication.
router.use(authenticate);

// Get employees owned by the authenticated user.
router.get(
  '/employees',
  asyncHandler(controller.listEmployees)
);

// Search must come before /employees/:eid.
router.get(
  '/employees/search',
  searchEmployeeValidation,
  validateRequest,
  asyncHandler(controller.searchEmployees)
);

// Create employee.
router.post(
  '/employees',
  uploadProfilePicture,
  createEmployeeValidation,
  validateRequest,
  asyncHandler(controller.createEmployee)
);

// Get employee by ID.
router.get(
  '/employees/:eid',
  employeeParamValidation,
  validateRequest,
  asyncHandler(controller.getEmployee)
);

// Update employee.
router.put(
  '/employees/:eid',
  uploadProfilePicture,
  [...employeeParamValidation, ...updateEmployeeValidation],
  validateRequest,
  asyncHandler(controller.updateEmployee)
);

// Delete employee.
router.delete(
  '/employees',
  deleteEmployeeQueryValidation,
  validateRequest,
  asyncHandler(controller.deleteEmployee)
);

module.exports = router;
