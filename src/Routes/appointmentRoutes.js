const express = require("express");
const router = express.Router();
// *=================================================================
//! Controller
let {
  create,
  update,
  remove,
  read,
} = require("../Controllers/appointmentController");

// *=================================================================
//! Auth-Middleware
let {
  authMiddleware,
  roleBaseMiddleware,
} = require("../Middlewares/authMiddleware");
// *=================================================================
//! Validation
let {
  createAppointmentValidation,
  readAppointmentValidation,
  removeAppointmentValidation,
  updateAppointmentValidation,
} = require("../Validation/appointmentValidation");

// *=================================================================
//! Validate-Middleware
let { validateRequest } = require("../Middlewares/validateRequest");
// *=================================================================

router
  .route("/update/:id")
  .put(authMiddleware, updateAppointmentValidation, validateRequest, update);

// *=================================================================
router
  .route("/create")
  .post(authMiddleware, createAppointmentValidation, validateRequest, create);
//* =================================================================

router
  .route("/remove/:id")
  .delete(authMiddleware, readAppointmentValidation, validateRequest, remove);
//* =================================================================

router
  .route("/read")
  .get(authMiddleware, readAppointmentValidation, validateRequest, read);

// *=================================================================

module.exports = router;
