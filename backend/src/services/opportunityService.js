const Opportunity = require("../models/Opportunity");

const createOpportunities = async (leads) => {
  return await Opportunity.insertMany(
    leads.map(lead => ({
      leadId: lead._id,
      stage: "Proposal"
    }))
  );
};

module.exports = { createOpportunities };
