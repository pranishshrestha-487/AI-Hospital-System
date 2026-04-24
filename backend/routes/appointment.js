const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");


// ✅ CREATE APPOINTMENT
router.post("/", async (req, res) => {
  try {
    const { userId, doctorId, date, symptoms } = req.body;

    const appointment = new Appointment({
      userId,        
      doctorId,      
      date,
      symptoms: symptoms || "none",
      status: "Pending"
    });

    await appointment.save();

    res.json(appointment);

  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});



router.get("/", async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("userId", "name email")              // 👤 PATIENT
      .populate("doctorId", "name specialization");  // 👨‍⚕️ DOCTOR

    res.json(appointments);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



router.put("/status/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json(appointment);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;