const express = require("express");
const router = express.Router();
// =================================================================
//! Controller
let { create, read, remove, update } = require("../Controllers/leadController");
// =================================================================
//! Validation-Middleware
let { validateRequest } = require("../Middlewares/validateRequest");
// =================================================================
//! Auth-Middleware
let {
  authMiddleware,
  roleBaseMiddleware,
} = require("../Middlewares/authMiddleware");
// =================================================================
//! Validation
let {
  validateCreateLead,
  validateReadLead,
  validateUpdateLead,
  validateRemoveLead,
} = require("../Validation/leadValidation");
// =================================================================
//  ! Routes
//* =================================================================
router
  .route("/create")
  .post(authMiddleware, validateCreateLead, validateRequest, create);
//*=================================================================
router
  .route("/read")
  .get(authMiddleware, validateReadLead, validateRequest, read);
//*=================================================================

router
  .route("/remove/:id")
  .delete(authMiddleware, validateRemoveLead, validateRequest, remove);

//*=================================================================
router
  .route("/update/:id")
  .put(authMiddleware, validateUpdateLead, validateRequest, update);

//*=================================================================

module.exports = router;
