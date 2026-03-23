const Report = require("../models/Report");

exports.saveReport = async (req, res) => {
  const { studentId, stream, scores } = req.body;

  const r = new Report({ studentId, stream, scores });
  await r.save();

  res.json({ message: "Report saved" });
};

exports.getReports = async (req, res) => {
  const { studentId } = req.params;

  const reports = await Report.find({ studentId });
  res.json(reports);
};