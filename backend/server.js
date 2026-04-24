const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/doctors", require("./routes/doctor"));
app.use("/api/appointment", require("./routes/appointment"));
app.use("/api/ai", require("./routes/ai")); 

// MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/hospital")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});