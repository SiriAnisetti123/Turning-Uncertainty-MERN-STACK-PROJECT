const express = require("express");
const router = express.Router();
const c = require("../controllers/reportController");

router.post("/save", c.saveReport);
router.get("/:studentId", c.getReports);

module.exports = router;