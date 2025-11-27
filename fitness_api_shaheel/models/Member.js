const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  contact: { type: String, required: true },
  membershipType: {
    type: String,
    enum: ["basic", "premium", "vip"],
    required: true
  },
  activeClasses: { type: Number, default: 0 }
});

module.exports = mongoose.model("Member", memberSchema);
