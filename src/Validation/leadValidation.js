const { body, param, query } = require("express-validator");

// ==============================================================

const validateCreateLead = [
  body("name")
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2 })
    .withMessage("Name must be at least 2 characters"),

  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Email must be valid")
    .normalizeEmail(),

  body("phone").optional().isMobilePhone().withMessage("Phone must be valid"),

  body("companyName")
    .optional()
    .isString()
    .withMessage("Company Name must be text"),

  body("source")
    .optional()
    .isIn(["referral", "website", "social_media"])
    .withMessage("Lead Source must be a valid option"),

  body("status")
    .optional()
    .isIn(["new", "contacted", "qualified",])
    .withMessage("Status must be a valid option"),

  body("location").optional().isString().withMessage("Location must be text"),

  body("website").optional().isURL().withMessage("Website must be a valid URL"),

  body("genre").optional().isString().withMessage("Genre must be text"),

  body("Description")
    .optional()
    .isString()
    .withMessage("Bio Description must be text"),

  body("initialNotes")
    .optional()
    .isString()
    .withMessage("Initial Notes must be text"),
];
// ==============================================================

const validateUpdateLead = [
  body("name")
    .optional()
    .isLength({ min: 2 })
    .withMessage("Name must be at least 2 characters"),

  body("email")
    .optional()
    .isEmail()
    .withMessage("Email must be valid")
    .normalizeEmail(),

  body("phone").optional().isMobilePhone().withMessage("Phone must be valid"),

  body("companyName")
    .optional()
    .isString()
    .withMessage("Company Name must be text"),

  body("source")
    .optional()
    .isIn(["referral", "website", "social_media"])
    .withMessage("Lead Source must be a valid option"),

  body("status")
    .optional()
    .isIn(["new", "contacted", "qualified", "lost", "won"])
    .withMessage("Status must be a valid option"),

  body("location").optional().isString().withMessage("Location must be text"),

  body("website").optional().isURL().withMessage("Website must be a valid URL"),

  body("genre").optional().isString().withMessage("Genre must be text"),

  body("Description")
    .optional()
    .isString()
    .withMessage("Bio Description must be text"),

  body("initialNotes")
    .optional()
    .isString()
    .withMessage("Initial Notes must be text"),
];

// ==============================================================

const validateRemoveLead = [
  param("id")
    .notEmpty()
    .withMessage("Lead ID is required")
    .isMongoId()
    .withMessage("Invalid Lead ID"),
];

// ==============================================================
const validateReadLead = [
  // Admin filter
  query("createdBy")
    .optional()
    .isMongoId()
    .withMessage("createdBy must be a valid Mongo ID"),

  // Filters
  query("status")
    .optional()
    .isIn(["new", "contacted", "qualified", "lost", "won"])
    .withMessage("Status must be a valid option"),

  query("source")
    .optional()
    .isIn(["referral", "website", "social_media"])
    .withMessage("Source must be a valid option"),

  query("genre").optional().isString().withMessage("Genre must be text"),

  // Searchable fields
  query("name").optional().isString().withMessage("Name must be text"),
  query("companyName")
    .optional()
    .isString()
    .withMessage("Company Name must be text"),
  query("location").optional().isString().withMessage("Location must be text"),
  query("Description")
    .optional()
    .isString()
    .withMessage("Description must be text"),
  query("initialNotes")
    .optional()
    .isString()
    .withMessage("Initial Notes must be text"),

  // Pagination
  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Page must be a number greater than 0"),
  query("limit")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Limit must be a number greater than 0"),

  // Sorting
  query("sortField")
    .optional()
    .isString()
    .withMessage("Sort field must be text"),
  query("sortOrder")
    .optional()
    .isIn(["asc", "desc"])
    .withMessage("Sort order must be 'asc' or 'desc'"),
];

// ==============================================================
module.exports = {
  validateCreateLead,
  validateUpdateLead,
  validateRemoveLead,
  validateReadLead,
};
