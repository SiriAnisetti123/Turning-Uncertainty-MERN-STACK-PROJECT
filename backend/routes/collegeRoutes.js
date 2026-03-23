const express = require("express");
const router = express.Router();

const colleges = {
  Engineering: [
    "IIT Hyderabad",
    "NIT Warangal",
    "VIT Vellore"
  ],
  Medical: [
    "AIIMS Delhi",
    "JIPMER",
    "Osmania Medical College"
  ],
  Commerce: [
    "SRCC Delhi",
    "Loyola College",
    "Christ University"
  ]
};

router.get("/:stream", (req, res) => {
  const stream = req.params.stream;
  res.json(colleges[stream] || []);
});

module.exports = router;