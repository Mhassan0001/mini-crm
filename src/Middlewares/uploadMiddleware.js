const multer = require("multer");
const path = require("path");
const fs = require("fs");

const uploadBase = path.join(__dirname, "..", "uploads");
const imageFolder = path.join(uploadBase, "images");
const audioFolder = path.join(uploadBase, "mp3");

if (!fs.existsSync(uploadBase)) fs.mkdirSync(uploadBase);
if (!fs.existsSync(imageFolder)) fs.mkdirSync(imageFolder);
if (!fs.existsSync(audioFolder)) fs.mkdirSync(audioFolder);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, imageFolder);
    } else if (file.mimetype === "audio/mpeg") {
      cb(null, audioFolder);
    } else {
      cb(new Error("Invalid file type"), false);
    }
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix + ext);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedImageExt = /\.(jpeg|jpg|png|gif)$/i;
  const allowedAudioExt = /\.mp3$/i;
  const ext = path.extname(file.originalname).toLowerCase();
  const mime = file.mimetype;

  if (
    (allowedImageExt.test(ext) && mime.startsWith("image/")) ||
    (allowedAudioExt.test(ext) && mime === "audio/mpeg")
  ) {
    cb(null, true);
  } else {
    cb(
      new Error("Only images (jpeg,jpg,png,gif) and MP3 files are allowed"),
      false
    );
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 1024 * 1024 * 10 }, // 10 MB max
});

module.exports = upload;
