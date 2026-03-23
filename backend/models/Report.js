const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student"
    },
    stream: String,
    scores: Object
  },
  { timestamps: true }
);

module.exports = mongoose.model("Report", reportSchema);