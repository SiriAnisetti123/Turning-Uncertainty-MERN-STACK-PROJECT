const express = require("express");
const router = express.Router();

const scholarships = {
  Engineering: [
    "AICTE Scholarship",
    "Inspire Scholarship"
  ],
  Medical: [
    "NEET Merit Scholarship",
    "National Medical Aid"
  ],
  Commerce: [
    "CA Scholarship Fund",
    "Business Excellence Award"
  ]
};

router.get("/:stream", (req, res) => {
  const stream = req.params.stream;
  res.json(scholarships[stream] || []);
});

module.exports = router;