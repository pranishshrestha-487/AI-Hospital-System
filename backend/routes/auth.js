const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body; 

    const user = new User({
      name,
      email,
      password,
      role: role || "patient" 
    });

    await user.save();

    res.json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("LOGIN INPUT:", email, password);

    const user = await User.findOne({ email, password });

    console.log("FOUND USER:", user);

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    res.json({
      message: "Login successful",
      user: user
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;