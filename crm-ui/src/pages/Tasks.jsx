import { useState, useEffect } from "react";
import axios from "axios";

function Tasks() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchTasks = async () => {
        try {
            const response = await axios.get("http://localhost:5000/api/tasks");
            setTasks(response.data);
        } catch (error) {
            console.error("Error fetching tasks:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const markComplete = async (id) => {
        try {
            await axios.patch(`http://localhost:5000/api/tasks/${id}`, { status: "Completed" });
            fetchTasks();
        } catch (error) {
            console.error("Error updating task", error);
        }
    };

    if (loading) return <div>Loading Tasks...</div>;

    return (
        <div>
            <h2>My Tasks</h2>
            {tasks.length === 0 ? (
                <p>No tasks found.</p>
            ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "15px", maxWidth: "800px", margin: "auto" }}>
                    {tasks.map((task) => (
                        <div key={task._id} className="card" style={{ marginTop: 0, display: "flex", justifyContent: "space-between", alignItems: "center", borderLeft: task.status === "Completed" ? "5px solid #48bb78" : "5px solid #ecc94b" }}>
                            <div>
                                <h3 style={{ margin: "0 0 5px 0", textDecoration: task.status === "Completed" ? "line-through" : "none" }}>{task.description}</h3>
                                <p style={{ margin: 0, color: "#666" }}>
                                    For: <strong>{task.leadId?.name || "Unknown Lead"}</strong> | Due: {new Date(task.dueDate).toLocaleDateString()}
                                </p>
                            </div>

                            {task.status !== "Completed" && (
                                <button
                                    onClick={() => markComplete(task._id)}
                                    style={{ background: "white", border: "1px solid #48bb78", color: "#48bb78" }}
                                >
                                    ✔ Done
                                </button>
                            )}
                            {task.status === "Completed" && (
                                <span style={{ color: "#48bb78", fontWeight: "bold" }}>Completed</span>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Tasks;
