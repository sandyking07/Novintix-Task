const express = require("express");
const router = express.Router();
const Lead = require("../models/Lead");
const Opportunity = require("../models/Opportunity");
const { calculateScore } = require("../services/leadService");


router.post("/", async (req, res) => {
    console.log("POST /api/leads HIT", req.body);
    try {
        const { name, email, phone, budget, project, role } = req.body;

        const newLead = new Lead({
            name,
            email,
            phone,
            budget: Number(budget),
            project,
            role
        });

        console.log("Calculating Score...");

        newLead.score = calculateScore(newLead);
        console.log("Score Calculated:", newLead.score);


        if (newLead.score >= 50) {
            newLead.status = "Qualified";
            newLead.priority = newLead.score >= 80 ? "High" : newLead.score >= 60 ? "Medium" : "Low";
        } else {
            newLead.status = "Unqualified";
        }

        console.log("Saving Lead...");
        const savedLead = await newLead.save();
        console.log("Lead Saved:", savedLead._id);


        if (savedLead.status === "Qualified") {
            try {
                console.log("Creating Opportunity...");
                await Opportunity.create({
                    leadId: savedLead._id,
                    stage: "New"
                });
                console.log("Opportunity Created");
            } catch (err) {
                console.error("Failed to create Opportunity:", err);
            }
        }

        res.status(201).json(savedLead);
    } catch (error) {
        console.error("Error creating lead:", error);
        res.status(500).json({ error: "Failed to create lead" });
    }
});


router.get("/", async (req, res) => {
    try {
        const { status } = req.query;
        const query = status ? { status } : {};
        const leads = await Lead.find(query).sort({ createdAt: -1 });
        res.json(leads);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch leads" });
    }
});


router.patch("/:id", async (req, res) => {
    try {
        const { status, stage } = req.body;
        const updateData = {};
        if (status) updateData.status = status;

        if (stage) updateData.stage = stage;

        const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true });


        if (stage) {
            await Opportunity.findOneAndUpdate(
                { leadId: lead._id },
                { stage: stage }
            );
        }

        res.json(lead);
    } catch (error) {
        res.status(500).json({ error: "Failed to update lead" });
    }
});

module.exports = router;
