const runComplianceCheck = (leads) => {
  for (let lead of leads) {
    if (!lead.email) {
      return "FAILED - Missing email";
    }
  }
  return "PASSED";
};

module.exports = { runComplianceCheck };
