const express = require("express");
const cors = require("cors");

const aiRoutes = require("./routes/routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/ai", aiRoutes);

app.get("/", (req, res) => {
  res.send("Backend Running Successfully");
});

module.exports = app;