const express = require("express");
const router = express.Router();
const Task = require("../models/Task");


router.post("/", async (req, res) => {
    try {
        const { leadId, description, dueDate, taskType } = req.body;
        const newTask = new Task({
            leadId,
            description,
            dueDate,
            taskType,
            status: "Pending"
        });
        await newTask.save();
        res.status(201).json(newTask);
    } catch (error) {
        console.error("Error creating task:", error);
        res.status(500).json({ error: "Failed to create task" });
    }
});


router.get("/", async (req, res) => {
    try {
        const tasks = await Task.find()
            .populate("leadId", "name email")
            .sort({ dueDate: 1 });
        res.json(tasks);
    } catch (error) {
        console.error("Error fetching tasks:", error);
        res.status(500).json({ error: "Failed to fetch tasks" });
    }
});


router.patch("/:id", async (req, res) => {
    try {
        const { status } = req.body;
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        res.json(task);
    } catch (error) {
        res.status(500).json({ error: "Failed to update task" });
    }
});

module.exports = router;
