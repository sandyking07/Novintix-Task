const mongoose = require("mongoose");

const opportunitySchema = new mongoose.Schema(
  {
    leadId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lead"
    },
    stage: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Opportunity", opportunitySchema);
