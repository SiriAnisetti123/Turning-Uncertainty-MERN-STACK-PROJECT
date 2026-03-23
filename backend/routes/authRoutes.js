const express = require("express");
const router = express.Router();
const User = require("../models/User");

/* SIGNUP */
router.post("/signup", async (req, res) => {
  const { username, password, email, mobile } = req.body;

  try {

    if (!email.endsWith("@gmail.com")) {
      return res.status(400).json({ message: "Email must end with @gmail.com" });
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
      return res.status(400).json({ message: "Mobile must be 10 digits" });
    }

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ message: "Username already exists" });
    }

    const existingMobile = await User.findOne({ mobile });
    if (existingMobile) {
      return res.status(400).json({ message: "Mobile number already exists" });
    }

    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const user = new User({ username, password, email, mobile });
    await user.save();

    res.json({ message: "Signup Successful" });

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

/* LOGIN */
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    if (user.password !== password) {
      return res.status(400).json({ message: "Wrong password" });
    }

    res.json({ message: "Login Successful", user });

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;