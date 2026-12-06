const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  membershipDate: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.models.Member || mongoose.model("Member", memberSchema);