const express = require("express");
const router = express.Router();
// =================================================================
//! Controller
let {
  createUser,
  login,
  createAdmin,
  logout,
} = require("../Controllers/authController");
// =================================================================
//! Validation-Middleware
let { validateRequest } = require("../Middlewares/validateRequest");
// =================================================================
//! Validation
let {
  createUserValidation,
  loginValidation,
  createAdminValidation,
} = require("../Validation/authValidation");

// =================================================================
//! Auth-Middleware
let {
  authMiddleware,
  roleBaseMiddleware,
} = require("../Middlewares/authMiddleware");
// =================================================================
//  ! Routes
// =================================================================
router.route("/create").post(createUserValidation, validateRequest, createUser);
// =================================================================

router
  .route("/createAdmin")
  .post(
    createAdminValidation,
    validateRequest,
    authMiddleware,
    roleBaseMiddleware("admin"),
    createAdmin
  );

// =================================================================

router.route("/login").post(loginValidation, validateRequest, login);

// =================================================================

router.get("/logout", logout);

// =================================================================
module.exports = router;
