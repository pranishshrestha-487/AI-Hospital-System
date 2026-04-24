const express = require("express");
const router = express.Router();
const analyzeSymptoms = require("../utils/aiDiagnosis");
const multer = require("multer");

const upload = multer({ dest: "uploads/" });


router.post("/analyze", (req, res) => {
  try {
    const { symptoms } = req.body;

    const result = analyzeSymptoms(symptoms);

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/image", upload.single("image"), (req, res) => {
  res.json({
    illness: "Possible external condition detected",
    doctor: "Dermatologist",
    urgency: "Low"
  });
});

module.exports = router;