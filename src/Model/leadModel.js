const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    companyName: {
      type: String,
      trim: true,
    },
    source: {
      type: String,
    },
    status: {
      type: String,
      enum: ["new", "contacted", "qualified"],
      default: "new",
    },
    location: {
      type: String,
      trim: true,
    },
    website: {
      type: String,
      trim: true,
    },
    genre: {
      type: String,
      trim: true,
    },
    Description: {
      type: String,
      trim: true,
    },
    initialNotes: {
      type: String,
      trim: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AuthModelCollection",
      required: true,
    },

    createdDate: {
      type: String,
      default: () => {
        const options = { year: "numeric", month: "short", day: "numeric" };
        return new Date().toLocaleDateString("en-US", options);
      },
    },
  },
  { timestamps: true }
);

let collection = mongoose.model("Lead", leadSchema);

module.exports = collection;
