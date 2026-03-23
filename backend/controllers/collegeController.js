const College = require("../models/College");

exports.getColleges = async (req, res) => {
  const { stream, marks } = req.query;

  const colleges = await College.find({
    stream,
    minMarks: { $lte: marks }
  });

  res.json(colleges);
};