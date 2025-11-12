let express = require("express");
let router = express.Router();
let upload = require("../Middlewares/uploadMiddleware");
let {
  create,
  updateImage,
  updateAudio,
  remove,
  read,
  update,
} = require("../Controllers/demoController");
let { authMiddleware } = require("../Middlewares/authMiddleware");
//* ===============================================
//! validation
let {
  readValidation,
  demoCreateValidation,
  demoUpdateValidation,
  updateImageValidation,
  updateAudioValidation,
  removeValidation,
} = require("../Validation/demoValidation");

//* ===============================================
//! validate-Middleware
let { validateRequest } = require("../Middlewares/validateRequest");

//* ===============================================

router.route("/create").post(
  authMiddleware,
  upload.fields([
    { name: "images", maxCount: 5 },
    { name: "audios", maxCount: 2 },
  ]),
  demoCreateValidation,
  validateRequest,
  create
);
//* ===============================================
router
  .route("/update-image/:id")
  .patch(
    authMiddleware,
    upload.single("image"),
    updateImageValidation,
    validateRequest,
    updateImage
  );
//* ===============================================
router
  .route("/update-audio/:id")
  .patch(
    authMiddleware,
    upload.single("audio"),
    updateAudioValidation,
    validateRequest,
    updateAudio
  );

//* ===============================================
router
  .route("/remove/:id")
  .delete(authMiddleware, removeValidation, validateRequest, remove);
//* ===============================================
router
  .route("/read")
  .get(authMiddleware, readValidation, validateRequest, read);
//* ===============================================
router
  .route("/update/:id")
  .patch(authMiddleware, demoUpdateValidation, validateRequest, update);
//* ===============================================
module.exports = router;
