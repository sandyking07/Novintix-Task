const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    leadId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lead"
    },
    taskType: { type: String },
    description: { type: String, required: true },
    status: { type: String, default: "Pending" },
    dueDate: { type: Date }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);
