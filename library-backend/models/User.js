// const mongoose = require("mongoose");

// const userSchema = new mongoose.Schema({
//   name: String,
//   email: { type: String, unique: true },
//   password: String,
//   role: {
//     type: String,
//     enum: ["admin", "user"],
//     default: "user"
//   }
// });

// module.exports = mongoose.model("User", userSchema);

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,

  email: {
    type: String,
    unique: true
  },

  password: String,

  role: {
    type: String,
    enum: ["admin", "user"],
    default: "user"
  },

  isBlocked: {
    type: Boolean,
    default: false
  },

  blockedReason: {
    type: String,
    default: ""
  }
});

module.exports =
  mongoose.models.User || mongoose.model("User", userSchema);
