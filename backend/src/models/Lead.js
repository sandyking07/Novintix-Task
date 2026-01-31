const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String },
    phone: { type: String },
    budget: { type: Number },
    project: { type: String },
    role: { type: String },
    score: { type: Number, default: 0 },
    status: { type: String, default: "New" },
    stage: { type: String, default: "New" },
    priority: { type: String, default: "Low" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lead", leadSchema);
