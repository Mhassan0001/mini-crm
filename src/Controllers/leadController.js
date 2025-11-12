let collection = require("../Model/leadModel");

//* ============================================================

let create = async (req, res) => {
  try {
    let userId = req.user.userId;
    let data = await collection.create({
      ...req.body,
      createdBy: userId,
    });
    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
//* ============================================================

let read = async (req, res) => {
  try {
    let filter = {};

    if (req.user.role === "admin") {
      if (req.query.createdBy) {
        filter.createdBy = req.query.createdBy;
      }
    } else {
      filter.createdBy = req.user.userId;
    }

    //! filters
    ["status", "source", "genre"].forEach((field) => {
      if (req.query[field]) filter[field] = req.query[field];
    });

    //! Searchable fields
    ["name", "companyName", "location", "Description", "initialNotes"].forEach(
      (field) => {
        if (req.query[field]) {
          filter[field] = { $regex: req.query[field], $options: "i" };
        }
      }
    );

    //! Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    //! Sorting
    const sortField = req.query.sortField || "name";
    const sortOrder = req.query.sortOrder === "asc" ? 1 : -1;

    const totalItems = await collection.countDocuments(filter);
    const totalPages = Math.ceil(totalItems / limit);
    const data = await collection
      .find(filter)
      .sort({ [sortField]: sortOrder })
      .skip(skip)
      .limit(limit);

    res.status(200).json({ data, page, limit, totalItems, totalPages });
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

    let data = await collection.findOneAndUpdate(filter, req.body, {
      new: true,
      runValidators: true,
    });

    if (!data) {
      return res.status(404).json({ msg: "Lead not found or not authorized" });
    }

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

    let data = await collection.findOneAndDelete(filter);

    if (!data) {
      return res.status(404).json({ msg: "Lead not found or not authorized" });
    }
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

//* ============================================================

module.exports = { create, read, update, remove };
