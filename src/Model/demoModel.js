const mongoose = require("mongoose");

const demoSchema = new mongoose.Schema(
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
    images: [
      {
        path: {
          type: String,
          trim: true,
        },
      },
    ],
    audios: [
      {
        path: {
          type: String,
          trim: true,
        },
      },
    ],
    status: {
      type: String,
      enum: ["new", "contacted", "qualified"],
      default: "new",
    },
    genre: {
      type: String,
      trim: true,
    },
    demoLink: {
      type: String,
      trim: true,
    },
    acchievement: {
      type: String,
      trim: true,
    },
    additionalInfo: {
      type: String,
      trim: true,
    },

    
    dateOfBirth: {
      type: Date,
    },

    
    SocialmediaFollowing: {
      facebook: { type: Number, default: 0 },
      instagram: { type: Number, default: 0 },
      twitter: { type: Number, default: 0 },
      youtube: { type: Number, default: 0 },
    },

    createdDate: {
      type: String,
      default: () => {
        const options = { year: "numeric", month: "short", day: "numeric" };
        return new Date().toLocaleDateString("en-US", options);
      },
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AuthModelCollection",
      required: true,
    },

    lead: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lead",
      required: true,
    },
  },
  { timestamps: true }
);

const DemoSubmission = mongoose.model("DemoSubmission", demoSchema);

module.exports = DemoSubmission;
