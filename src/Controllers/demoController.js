let collection = require("../Model/demoModel");
let fs = require("fs");
let path = require("path");
const mongoose = require("mongoose");
// *==================================================

let create = async (req, res) => {
  try {
    let userId = req.user.userId;

    let imagePaths = [];
    let audioPaths = [];

    if (req.files) {
      if (req.files.images) {
        req.files.images.forEach((file) => {
          imagePaths.push({ path: `uploads/images/${file.filename}` });
        });
      }
      if (req.files.audios) {
        req.files.audios.forEach((file) => {
          audioPaths.push({ path: `uploads/mp3/${file.filename}` });
        });
      }
    }

    let data = await collection.create({
      ...req.body,
      createdBy: userId,
      images: imagePaths,
      audios: audioPaths,
    });

    res.status(201).json({
      success: true,
      message: "Data created successfully",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// *==================================================

let update = async (req, res) => {
  try {
    let userId = req.user.userId;
    let _id = req.params.id;
    let role = req.user.role;
    let filter = role === "admin" ? { _id } : { _id, createdBy: userId };

    let data = await collection.findOneAndUpdate(filter, req.body, {
      new: true,
      runValidators: true,
    });
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// *==================================================

const updateImage = async (req, res) => {
  try {
    const docId = req.params.id;
    const imageId = req.body.imageId;
    const file = req.file;

    const { role, userId } = req.user || {};

    if (!file) {
      return res.status(400).json({ msg: "No file uploaded" });
    }

    let filter;
    if (role === "admin") {
      filter = { _id: docId, "images._id": imageId };
    } else {
      filter = { _id: docId, createdBy: userId, "images._id": imageId };
    }

    const doc = await collection.findOne(filter);
    if (!doc)
      return res
        .status(404)
        .json({ msg: "Document not found or access denied" });

    const imageObj = doc.images.id(imageId);
    if (!imageObj) return res.status(404).json({ msg: "Image not found" });

    if (imageObj.path) {
      const oldPath = path.join(__dirname, "..", imageObj.path);
      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }
    }

    imageObj.path = `uploads/images/${file.filename}`;

    await doc.save();

    res.json({
      success: true,
      msg: "Image updated successfully",
      data: doc,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};
// *==================================================

const updateAudio = async (req, res) => {
  try {
    const docId = req.params.id;
    const audioId = req.body.audioId;
    const file = req.file;

    const { role, userId } = req.user || {};

    if (!file) {
      return res.status(400).json({ msg: "No file uploaded" });
    }

    let filter;
    if (role === "admin") {
      filter = { _id: docId, "audios._id": audioId };
    } else {
      filter = { _id: docId, createdBy: userId, "audios._id": audioId };
    }

    const doc = await collection.findOne(filter);
    if (!doc)
      return res
        .status(404)
        .json({ msg: "Document not found or access denied" });

    const audioObj = doc.audios.id(audioId);
    if (!audioObj) return res.status(404).json({ msg: "Audio not found" });

    if (audioObj.path) {
      const oldPath = path.join(__dirname, "..", audioObj.path);
      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }
    }

    audioObj.path = `uploads/mp3/${file.filename}`;

    await doc.save();

    res.json({
      success: true,
      msg: "Audio updated successfully",
      data: doc,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};

// *==================================================

let remove = async (req, res) => {
  try {
    let docId = req.params.id;

    const { role, userId } = req.user;
    let filter;

    if (role === "admin") {
      filter = { _id: docId };
    } else {
      filter = { _id: docId, createdBy: userId };
    }

    let doc = await collection.findOne(filter);
    if (!doc) {
      return res.status(404).json({ msg: "doc not found" });
    }

    if (doc.images && doc.images.length > 0) {
      doc.images.forEach((img) => {
        if (img.path) {
          let imgPath = path.join(__dirname, "..", img.path);

          if (fs.existsSync(imgPath)) {
            fs.unlinkSync(imgPath);
          }
        }
      });
    }

    if (doc.audios && doc.audios.length > 0) {
      doc.audios.forEach((audio) => {
        if (audio.path) {
          let audioPath = path.join(__dirname, "..", audio.path);

          if (fs.existsSync(audioPath)) {
            fs.unlinkSync(audioPath);
          }
        }
      });
    }

    await collection.findOneAndDelete(filter);

    res.status(200).json({
      success: true,
      msg: "document and its file deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// *==================================================

let read = async (req, res) => {
  try {
    let filter = {};

    //! ===== Role-based access =====
    if (req.user.role === "admin") {
      if (req.query.createdBy) filter.createdBy = req.query.createdBy;
    } else {
      filter.createdBy = req.user.userId;
    }

    ["status", "genre"].forEach((field) => {
      if (req.query[field]) filter[field] = req.query[field];
    });

    //! ===== Searching
    ["name", "email", "phone", "acchievement", "additionalInfo"].forEach(
      (field) => {
        if (req.query[field]) {
          filter[field] = { $regex: req.query[field], $options: "i" };
        }
      }
    );

    //! ===== Pagination =====
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    //! ===== Sorting =====
    const sortField = req.query.sortField || "createdAt"; // default to createdAt
    const sortOrder = req.query.sortOrder === "asc" ? 1 : -1;

    const totalItems = await collection.countDocuments(filter);
    const totalPages = Math.ceil(totalItems / limit);

    const data = await collection
      .find(filter)
      .populate("lead", "name email phone")
      .populate("createdBy", "name email role")
      .sort({ [sortField]: sortOrder })
      .skip(skip)
      .limit(limit);

    res.status(200).json({ data, page, limit, totalItems, totalPages });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// *==================================================
module.exports = {
  create,
  update,
  updateImage,
  updateAudio,
  remove,
  read,
};
