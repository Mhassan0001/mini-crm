const { body, param, query } = require("express-validator");

const demoCreateValidation = [
  body("name")
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2 })
    .withMessage("Name should be at least 2 characters"),

  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format"),

  body("lead")
    .notEmpty()
    .withMessage("Lead is required")
    .isMongoId()
    .withMessage("Lead must be a valid ID"),

  body("phone").optional().isMobilePhone().withMessage("Invalid phone number"),

  body("status")
    .optional()
    .isIn(["new", "contacted", "qualified"])
    .withMessage("Status must be new, contacted, or qualified"),

  body("genre").optional().isString().withMessage("Genre must be a string"),

  body("demoLink")
    .optional()
    .isURL()
    .withMessage("Demo link must be a valid URL"),

  body("acchievement")
    .optional()
    .isString()
    .withMessage("Achievement must be a string"),

  body("additionalInfo")
    .optional()
    .isString()
    .withMessage("Additional info must be a string"),

  body("dateOfBirth")
    .optional()
    .isDate()
    .withMessage("Date of birth must be a valid date"),

  body("SocialmediaFollowing.facebook")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Facebook followers must be a positive number"),

  body("SocialmediaFollowing.instagram")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Instagram followers must be a positive number"),

  body("SocialmediaFollowing.twitter")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Twitter followers must be a positive number"),

  body("SocialmediaFollowing.youtube")
    .optional()
    .isInt({ min: 0 })
    .withMessage("YouTube followers must be a positive number"),

  body("images")
    .optional()
    .isArray()
    .withMessage("Images must be an array")
    .bail()
    .custom((images) => {
      for (let img of images) {
        if (!img.path || typeof img.path !== "string") {
          throw new Error("Each image must have a valid path string");
        }
      }
      return true;
    }),

  body("audios")
    .optional()
    .isArray()
    .withMessage("Audios must be an array")
    .bail()
    .custom((audios) => {
      for (let audio of audios) {
        if (!audio.path || typeof audio.path !== "string") {
          throw new Error("Each audio must have a valid path string");
        }
      }
      return true;
    }),
];

// *============================================================

const demoUpdateValidation = [
  body("name")
    .optional()
    .isLength({ min: 2 })
    .withMessage("Name should be at least 2 characters"),

  body("email").optional().isEmail().withMessage("Invalid email format"),

  body("phone").optional().isMobilePhone().withMessage("Invalid phone number"),

  body("status")
    .optional()
    .isIn(["new", "contacted", "qualified"])
    .withMessage("Status must be new, contacted, or qualified"),

  body("genre").optional().isString().withMessage("Genre must be a string"),

  body("demoLink")
    .optional()
    .isURL()
    .withMessage("Demo link must be a valid URL"),

  body("acchievement")
    .optional()
    .isString()
    .withMessage("Achievement must be a string"),

  body("additionalInfo")
    .optional()
    .isString()
    .withMessage("Additional info must be a string"),

  body("dateOfBirth")
    .optional()
    .isDate()
    .withMessage("Date of birth must be a valid date"),

  body("SocialmediaFollowing.facebook")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Facebook followers must be a positive number"),

  body("SocialmediaFollowing.instagram")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Instagram followers must be a positive number"),

  body("SocialmediaFollowing.twitter")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Twitter followers must be a positive number"),

  body("SocialmediaFollowing.youtube")
    .optional()
    .isInt({ min: 0 })
    .withMessage("YouTube followers must be a positive number"),
];

// *============================================================

const updateImageValidation = [
  body("imageId")
    .notEmpty()
    .withMessage("Image ID is required")
    .isMongoId()
    .withMessage("Invalid Image ID"),
];

// *============================================================

const updateAudioValidation = [
  body("audioId")
    .notEmpty()
    .withMessage("Audio ID is required")
    .isMongoId()
    .withMessage("Invalid Audio ID"),
];

// *============================================================

const removeValidation = [
  param("id")
    .notEmpty()
    .withMessage("Document ID is required")
    .isMongoId()
    .withMessage("Invalid Document ID"),
];
// *============================================================
const readValidation = [
  query("createdBy").optional().isMongoId().withMessage("Invalid createdBy ID"),

  query("status")
    .optional()
    .isIn(["new", "contacted", "qualified"])
    .withMessage("Status must be new, contacted, or qualified"),

  query("genre").optional().isString().withMessage("Genre must be a string"),

  query("name").optional().isString().withMessage("Name must be a string"),
  query("email").optional().isString().withMessage("Email must be a string"),
  query("phone").optional().isString().withMessage("Phone must be a string"),
  query("acchievement")
    .optional()
    .isString()
    .withMessage("Achievement must be a string"),
  query("additionalInfo")
    .optional()
    .isString()
    .withMessage("Additional info must be a string"),

  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Page must be an integer >= 1"),
  query("limit")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Limit must be an integer >= 1"),

  query("sortField")
    .optional()
    .isString()
    .withMessage("Sort field must be a string"),
  query("sortOrder")
    .optional()
    .isIn(["asc", "desc"])
    .withMessage("Sort order must be 'asc' or 'desc'"),
];
// *============================================================

module.exports = {
  demoCreateValidation,
  demoUpdateValidation,
  updateImageValidation,
  updateAudioValidation,
  removeValidation,
  readValidation,
};
