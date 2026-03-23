const mongoose = require("mongoose");

const scholarshipSchema = new mongoose.Schema({
  name: String,
  stream: String,
  minMarks: Number,
  amount: String
});

module.exports = mongoose.model("Scholarship", scholarshipSchema);