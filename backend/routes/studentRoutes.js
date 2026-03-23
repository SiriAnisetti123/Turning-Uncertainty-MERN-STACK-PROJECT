const express = require("express");
const router = express.Router();
const controller = require("../controllers/studentController");

router.post("/auth", controller.auth);

module.exports = router;