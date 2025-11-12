let collection = require("../Model/appointmentModel");

//* ============================================================
let create = async (req, res) => {
  try {
    let userId = req.user.userId;
    let newAppointment = await collection.create({
      ...req.body,
      createdBy: userId,
    });
    let data = await collection
      .findById(newAppointment._id)
      .populate("lead", "name email phone")
      .populate("createdBy", "name email role");

    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
//* ============================================================

const update = async (req, res) => {
  try {
    let userId = req.user.userId;
    let _id = req.params.id;
    let role = req.user.role;
    let filter = role === "admin" ? { _id } : { _id, createdBy: userId };

    const allowedFields = [
      "name",
      "email",
      "phone",
      "timeSlots",
      "appointmentDate",
      "appointmentType",
      "duration",
      "location",
      "initialNotes",
    ];

    let updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    let updateData = await collection.findOneAndUpdate(filter, updates, {
      new: true,
      runValidators: true,
    });

    if (!updateData) {
      return res
        .status(404)
        .json({ msg: "Appointment not found or not Authorized" });
    }
    let data = await collection
      .findById(updateData._id)
      .populate("lead", "name email phone")
      .populate("createdBy", "name email role");

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

//* ============================================================

let remove = async (req, res) => {
  try {
    let userId = req.user.userId;
    let _id = req.params.id;
    let role = req.user.role;
    let filter = role === "admin" ? { _id } : { _id, createdBy: userId };

    let data = await collection
      .findOneAndDelete(filter)
      .populate("lead", "name email phone")
      .populate("createdBy", "name email role");

    if (!data) {
      return res.status(404).json({ msg: "Appointment  not found" });
    }
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

//* ============================================================

let read = async (req, res) => {
  try {
    let filter = {};

    //! ===== Role-based access =====
    if (req.user.role === "admin") {
      if (req.query.createdBy) filter.createdBy = req.query.createdBy;
    } else {
      filter.createdBy = req.user.userId;
    }

    //! ===== Exact match filters =====
    ["appointmentType", "duration", "timeSlots", "location"].forEach(
      (field) => {
        if (req.query[field]) filter[field] = req.query[field];
      }
    );

    //! ===== Searchable fields =====
    ["name", "email", "phone", "initialNotes"].forEach((field) => {
      if (req.query[field]) {
        filter[field] = { $regex: req.query[field], $options: "i" };
      }
    });

    //! ===== Pagination =====
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    //! ===== Sorting =====
    const sortField = req.query.sortField || "appointmentDate";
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

//* ============================================================

module.exports = { create, update, remove, read };
