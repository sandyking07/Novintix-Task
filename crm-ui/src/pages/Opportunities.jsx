import { useState, useEffect } from "react";
import axios from "axios";

function Opportunities() {
    const [opportunities, setOpportunities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
    const [selectedLeadId, setSelectedLeadId] = useState(null);
    const [taskData, setTaskData] = useState({ description: "", dueDate: "" });

    const fetchOpportunities = async () => {
        try {

            const response = await axios.get("http://localhost:5000/api/leads");
            setOpportunities(response.data);
        } catch (error) {
            console.error("Error fetching opportunities:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOpportunities();
    }, []);

    const handleStageChange = async (id, newStage) => {
        const updated = opportunities.map(opp =>
            opp._id === id ? { ...opp, stage: newStage } : opp
        );
        setOpportunities(updated);

        try {
            await axios.patch(`http://localhost:5000/api/leads/${id}`, { stage: newStage });
        } catch (error) {
            console.error("Failed to update stage", error);
            fetchOpportunities();
        }
    };

    const openTaskModal = (leadId) => {
        setSelectedLeadId(leadId);
        setIsTaskModalOpen(true);
    };

    const submitTask = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:5000/api/tasks", {
                leadId: selectedLeadId,
                description: taskData.description,
                dueDate: taskData.dueDate,
                taskType: "General"
            });
            alert("Task added successfully!");
            setIsTaskModalOpen(false);
            setTaskData({ description: "", dueDate: "" });
        } catch (error) {
            console.error("Failed to add task", error);
            alert("Failed to add task");
        }
    };

    const qualifiedLeads = opportunities.filter(opp => opp.status === "Qualified");
    const unqualifiedLeads = opportunities.filter(opp => opp.status !== "Qualified");

    if (loading) return <div>Loading Opportunities...</div>;

    return (
        <div>
            <h2>Opportunities Pipeline</h2>

            <h3>Qualified Leads</h3>
            {qualifiedLeads.length === 0 ? (
                <p>No qualified leads found yet.</p>
            ) : (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
                    {qualifiedLeads.map((opp) => (
                        <div key={opp._id} className="card" style={{ marginTop: 0 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                                <h3 style={{ margin: "0 0 10px 0" }}>{opp.name}</h3>
                                <span style={{
                                    background: opp.priority === "High" ? "#fed7d7" : "#feebc8",
                                    color: opp.priority === "High" ? "#c53030" : "#c05621",
                                    padding: "4px 8px",
                                    borderRadius: "12px",
                                    fontSize: "0.8em",
                                    fontWeight: "bold"
                                }}>
                                    {opp.priority}
                                </span>
                            </div>

                            <p><strong>Project:</strong> {opp.project || "N/A"}</p>
                            <p><strong>Budget:</strong> ${opp.budget?.toLocaleString()}</p>
                            <p><strong>Contact:</strong> {opp.email}</p>

                            <div style={{ marginTop: "15px" }}>
                                <label style={{ display: "block", fontSize: "0.9em", marginBottom: "5px", color: "#666" }}>
                                    Current Stage
                                </label>
                                <select
                                    value={opp.stage || "New"}
                                    onChange={(e) => handleStageChange(opp._id, e.target.value)}
                                    style={{ marginBottom: "10px", width: "100%" }}
                                >
                                    <option value="New">New</option>
                                    <option value="Contacted">Contacted</option>
                                    <option value="Meeting Scheduled">Meeting Scheduled</option>
                                    <option value="Proposal Sent">Proposal Sent</option>
                                    <option value="Closed Won">Closed Won</option>
                                    <option value="Closed Lost">Closed Lost</option>
                                </select>

                                <button
                                    onClick={() => openTaskModal(opp._id)}
                                    style={{ width: "100%", background: "#e2e8f0", color: "#2d3748", border: "1px solid #cbd5e0" }}
                                >
                                    + Add Task
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <h3 style={{ marginTop: "40px", color: "#718096" }}>Unqualified Leads (Low Score)</h3>
            {unqualifiedLeads.length === 0 ? (
                <p>No unqualified leads.</p>
            ) : (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px", opacity: 0.7 }}>
                    {unqualifiedLeads.map((opp) => (
                        <div key={opp._id} className="card" style={{ marginTop: 0, background: "#f7fafc" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                                <h3 style={{ margin: "0 0 10px 0", color: "#4a5568" }}>{opp.name}</h3>
                                <span style={{
                                    background: "#cbd5e0",
                                    color: "#4a5568",
                                    padding: "4px 8px",
                                    borderRadius: "12px",
                                    fontSize: "0.8em",
                                    fontWeight: "bold"
                                }}>
                                    Unqualified
                                </span>
                            </div>
                            <p><strong>Score:</strong> {opp.score}</p>
                            <p><strong>Role:</strong> {opp.role}</p>
                            <p><strong>Budget:</strong> ${opp.budget?.toLocaleString()}</p>
                        </div>
                    ))}
                </div>
            )}
            {isTaskModalOpen && (
                <div style={{
                    position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
                    background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center"
                }}>
                    <div className="card" style={{ width: "400px", marginTop: 0 }}>
                        <h3>Add Task</h3>
                        <form onSubmit={submitTask}>
                            <input
                                placeholder="Task Description"
                                value={taskData.description}
                                onChange={(e) => setTaskData({ ...taskData, description: e.target.value })}
                                required
                            />
                            <input
                                type="date"
                                value={taskData.dueDate}
                                onChange={(e) => setTaskData({ ...taskData, dueDate: e.target.value })}
                                required
                            />
                            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                                <button type="submit">Save Task</button>
                                <button type="button" onClick={() => setIsTaskModalOpen(false)} style={{ background: "transparent", color: "#666", border: "1px solid #ccc" }}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Opportunities;
