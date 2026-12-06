
const mongoose = require("mongoose");

const providerSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },

    fullName: {
      type: String,
      required: true,
      trim: true
    },

    phone: {
      type: String,
      required: true,
      trim: true
    },

    serviceCategory: {
      type: String,
      required: true,
      trim: true
    },

    experience: {
      type: Number,
      default: 0,
      min: 0
    },

    description: {
      type: String,
      default: "",
      trim: true
    },

    documents: [{
      name: String,
      fileUrl: String
    }],

    status: {
      type: String,
      enum: ["pending", "verified", "rejected"],
      default: "pending"
    },

    rejectionReason: {
      type: String,
      default: ""
    },

    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    reviewedAt: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Provider ||
  mongoose.model("Provider", providerSchema);
