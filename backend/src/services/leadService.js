const Lead = require("../models/Lead");

const generateLeads = async () => {
  return await Lead.insertMany([
    { name: "ABC Corp", email: "abc@corp.com", score: 90 },
    { name: "XYZ Ltd", email: "xyz@ltd.com", score: 70 },
    { name: "NoMail Pvt", email: "", score: 40 }
  ]);
};

const calculateScore = (lead) => {
  let score = 0;

  if (lead.budget > 10000) score += 40;
  else if (lead.budget > 5000) score += 20;
  else score += 10;


  if (lead.role === "Decision Maker") score += 30;
  else if (lead.role === "Influencer") score += 15;
  else score += 5;


  if (lead.project && lead.project.length > 10) score += 30;
  else score += 10;

  return score;
};

const qualifyLeads = async (leads) => {
  const qualified = [];

  for (let lead of leads) {

    if (lead.score === 0 || !lead.score) {
      lead.score = calculateScore(lead);
    }

    if (lead.score >= 50) {
      lead.status = "Qualified";
      lead.priority =
        lead.score >= 80 ? "High" :
          lead.score >= 60 ? "Medium" : "Low";

      await lead.save();
      qualified.push(lead);
    }
  }
  return qualified;
};

module.exports = { generateLeads, qualifyLeads, calculateScore };
