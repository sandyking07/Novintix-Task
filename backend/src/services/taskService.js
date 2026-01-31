const Task = require("../models/Task");

const createFollowUps = async (leads) => {
  return await Task.insertMany(
    leads.map(lead => ({
      leadId: lead._id,
      taskType: "Follow-up Call",
      status: "Pending",
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)
    }))
  );
};

module.exports = { createFollowUps };
