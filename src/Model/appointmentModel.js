const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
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
    timeSlots: {
      type: String,
      trim: true,
      enum: [
        "9:00 AM - 9:30 AM",
        "9:30 AM - 10:00 AM",
        "10:00 AM - 10:30 AM",
        "10:30 AM - 11:00 AM",
        "11:00 AM - 11:30 AM",
        "11:30 AM - 12:00 PM",
      ],
    },
    appointmentDate: {
      type: Date,
      required: true,
    },
    appointmentType: {
      type: String,
      required: true,
      enum: [
        "Demo Review",
        "Contract Disscusion",
        "Studio Tour",
        "Reccording session",
        "Social Media",
        "Other",
      ],
    },
    duration: {
      type: String,
      required: true,
      enum: ["30 minutes", "1 hour", "1.5 hours", "2 hours"],
      default: "1 hour",
    },
    location: {
      type: String,
      trim: true,
    },
    initialNotes: {
      type: String,
      trim: true,
    },

    createdDate: {
      type: String,
      default: () => {
        const options = { year: "numeric", month: "short", day: "numeric" };
        return new Date().toLocaleDateString("en-US", options);
      },
    },

    lead: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lead",
      required: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AuthModelCollection",
      required: true,
    },
  },
  { timestamps: true }
);

let collection = mongoose.model("Appointment", appointmentSchema);

module.exports = collection;
