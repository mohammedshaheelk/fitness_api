const mongoose = require("mongoose");

const classSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  trainer: { type: String, required: true },
  schedule: { type: String, required: true },
  capacity: { type: Number, required: true, min: 1 },
  membersEnrolled: { type: Number, default: 0 }
});

module.exports = mongoose.model("Class", classSchema);
