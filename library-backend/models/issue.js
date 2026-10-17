
// const mongoose = require("mongoose");

// const issueSchema = new mongoose.Schema(
//   {
//     user: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true
//     },

//     book: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Book",
//       required: true
//     },

//     issueDate: {
//       type: Date,
//       default: Date.now
//     },
//     dueDate: {
//       type: Date,
//       required: true
//     },


//     returnDate: {
//       type: Date
//     },

//     returned: {
//       type: Boolean,
//       default: false
//     }
//   },
//   { timestamps: true }
// );

// module.exports =
//   mongoose.models.Issue || mongoose.model("Issue", issueSchema);

const mongoose = require("mongoose");

const issueSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
      required: true
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending"
    },

    requestedAt: {
      type: Date,
      default: Date.now
    },

    issueDate: {
      type: Date
    },

    dueDate: {
      type: Date
    },

    returnDate: {
      type: Date
    },

    returned: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Issue || mongoose.model("Issue", issueSchema);
