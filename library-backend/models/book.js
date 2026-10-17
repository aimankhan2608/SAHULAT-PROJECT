

const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    author: {
      type: String,
      required: true
    },

    category: {
      type: String
    },

    isbn: {
      type: String,
      unique: true
    },

    quantity: {
      type: Number,
      required: true,
      min: 0
    },

    availableQuantity: {
      type: Number,
      required: true,
      min: 0
    },

    coverImage: {
      type: String
    },

    pdf: {
      type: String // for future PDF file
    }
  },
  {
    timestamps: true // 🔥 adds createdAt & updatedAt
  }
);

// ✅ prevent overwrite error
module.exports =
  mongoose.models.Book || mongoose.model("Book", bookSchema);