const { body, param, query } = require("express-validator");

//! =====================================================================

const createAppointmentValidation = [
  body("name")
    .notEmpty()
    .withMessage("Name is required")
    .isString()
    .withMessage("Name must be a string")
    .trim(),

  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format")
    .normalizeEmail(),

  body("phone")
    .optional()
    .isString()
    .withMessage("Phone must be a string")
    .trim(),

  body("timeSlots")
    .notEmpty()
    .withMessage("Time slot is required")
    .isIn([
      "9:00 AM - 9:30 AM",
      "9:30 AM - 10:00 AM",
      "10:00 AM - 10:30 AM",
      "10:30 AM - 11:00 AM",
      "11:00 AM - 11:30 AM",
      "11:30 AM - 12:00 PM",
    ])
    .withMessage("Invalid time slot"),

  body("appointmentDate")
    .notEmpty()
    .withMessage("Appointment date is required")
    .isISO8601()
    .withMessage("Invalid date format (must be YYYY-MM-DD)"),

  body("appointmentType")
    .notEmpty()
    .withMessage("Appointment type is required")
    .isIn([
      "Demo Review",
      "Contract Disscusion",
      "Studio Tour",
      "Reccording session",
      "Social Media",
      "Other",
    ])
    .withMessage("Invalid appointment type"),

  body("duration")
    .notEmpty()
    .withMessage("Duration is required")
    .isIn(["30 minutes", "1 hour", "1.5 hours", "2 hours"])
    .withMessage("Invalid duration"),

  body("location")
    .optional()
    .isString()
    .withMessage("Location must be a string")
    .trim(),

  body("initialNotes")
    .optional()
    .isString()
    .withMessage("Notes must be a string")
    .trim(),

  body("lead")
    .notEmpty()
    .withMessage("Lead is required")
    .isMongoId()
    .withMessage("Invalid Lead ID"),
];
//! =====================================================================

const updateAppointmentValidation = [
  body("name")
    .optional()
    .isString()
    .withMessage("Name must be a string")
    .trim(),
  body("email")
    .optional()
    .isEmail()
    .withMessage("Invalid email format")
    .normalizeEmail(),
  body("phone")
    .optional()
    .isString()
    .withMessage("Phone must be a string")
    .trim(),
  body("timeSlots")
    .optional()
    .isIn([
      "9:00 AM - 9:30 AM",
      "9:30 AM - 10:00 AM",
      "10:00 AM - 10:30 AM",
      "10:30 AM - 11:00 AM",
      "11:00 AM - 11:30 AM",
      "11:30 AM - 12:00 PM",
    ])
    .withMessage("Invalid time slot"),
  body("appointmentDate")
    .optional()
    .isISO8601()
    .withMessage("Invalid date format (must be YYYY-MM-DD)"),
  body("appointmentType")
    .optional()
    .isIn([
      "Demo Review",
      "Contract Disscusion",
      "Studio Tour",
      "Reccording session",
      "Social Media",
      "Other",
    ])
    .withMessage("Invalid appointment type"),
  body("duration")
    .optional()
    .isIn(["30 minutes", "1 hour", "1.5 hours", "2 hours"])
    .withMessage("Invalid duration"),
  body("location")
    .optional()
    .isString()
    .withMessage("Location must be a string")
    .trim(),
  body("initialNotes")
    .optional()
    .isString()
    .withMessage("Notes must be a string")
    .trim(),
];

// !=====================================================================

const removeAppointmentValidation = [
  param("id")
    .notEmpty()
    .withMessage("Appointment ID is required")
    .isMongoId()
    .withMessage("Invalid Appointment ID"),
];

// !=====================================================================

const readAppointmentValidation = [
  // Pagination
  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Page must be a positive integer"),
  query("limit")
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage("Limit must be between 1 and 100"),

  // Sorting
  query("sortField")
    .optional()
    .isIn(["appointmentDate", "name", "email", "phone", "location"])
    .withMessage("Invalid sort field"),
  query("sortOrder")
    .optional()
    .isIn(["asc", "desc"])
    .withMessage("Sort order must be 'asc' or 'desc'"),

  // Filters (Exact match)
  query("appointmentType")
    .optional()
    .isString()
    .withMessage("Appointment type must be string"),
  query("duration")
    .optional()
    .isString()
    .withMessage("Duration must be string"),
  query("timeSlots")
    .optional()
    .isString()
    .withMessage("TimeSlots must be string"),
  query("location")
    .optional()
    .isString()
    .withMessage("Location must be string"),

  // Search fields
  query("name").optional().isString().withMessage("Name must be string"),
  query("email").optional().isEmail().withMessage("Email must be valid"),
  query("phone").optional().isString().withMessage("Phone must be string"),
  query("initialNotes")
    .optional()
    .isString()
    .withMessage("Initial notes must be string"),

  // Role based filter
  query("createdBy")
    .optional()
    .isMongoId()
    .withMessage("CreatedBy must be a valid MongoId"),
];

//! =====================================================================

module.exports = {
  createAppointmentValidation,
  updateAppointmentValidation,
  removeAppointmentValidation,
  readAppointmentValidation,
};
// =====================================================================
