const Scholarship = require("../models/Scholarship");

exports.getScholarships = async (req, res) => {
  const { stream, marks } = req.query;

  const data = await Scholarship.find({
    stream,
    minMarks: { $lte: marks }
  });

  res.json(data);
};