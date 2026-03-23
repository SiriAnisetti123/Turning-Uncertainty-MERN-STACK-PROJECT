const mongoose = require("mongoose");

const collegeSchema = new mongoose.Schema({
  name: String,
  location: String,
  stream: String,
  minMarks: Number
});

module.exports = mongoose.model("College", collegeSchema);