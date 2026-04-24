const express = require("express");
const router = express.Router();
const Doctor = require("../models/Doctor");


router.post("/", async (req, res) => {
  try {
    const { name, specialization, availableSlots, userId } = req.body;

    if (!name || !specialization || !userId) {
      return res.status(400).json({
        message: "Name, specialization and userId are required"
      });
    }

    const doctor = new Doctor({
      name,
      specialization,
      userId, 
      availableSlots: availableSlots || []
    });

    await doctor.save();
    res.json(doctor);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



router.get("/", async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.get("/special/:type", async (req, res) => {
  try {
    const doctors = await Doctor.find({
      specialization: {
        $regex: req.params.type,
        $options: "i"
      }
    });

    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.get("/seed", async (req, res) => {
  try {
    await Doctor.deleteMany();

    res.json({
      message: "⚠️ Doctors cleared. Please add doctors manually with userId."
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.get("/:id", async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.json(doctor);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.put("/:id", async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(doctor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.delete("/:id", async (req, res) => {
  try {
    await Doctor.findByIdAndDelete(req.params.id);
    res.json({ message: "Doctor deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;