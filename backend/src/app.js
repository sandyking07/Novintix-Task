const express = require("express");
const cors = require("cors");

const app = express();


app.use(cors());

app.use(express.json());

const leadRoutes = require("./routes/leads");
const taskRoutes = require("./routes/tasks");

app.use("/api/leads", leadRoutes);
app.use("/api/tasks", taskRoutes);

app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

module.exports = app;
