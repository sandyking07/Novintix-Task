import { useState } from "react";
import axios from "axios";

function LeadForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        budget: "",
        project: "",
        role: "Evaluator"
    });

    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setResult(null);

        try {
            const response = await axios.post("http://localhost:5000/api/leads", formData);
            setResult({ success: true, lead: response.data });

            if (response.data.status === "Qualified") {

            }
        } catch (error) {
            console.error(error);
            const msg = error.response?.data?.error || error.message || "Failed to submit lead";
            setResult({ success: false, message: msg });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="card" style={{ maxWidth: "600px", margin: "auto" }}>
            <h2>Capture New Lead</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Company/Name</label>
                    <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Acme Corp"
                    />
                </div>

                <div className="form-group">
                    <label>Email</label>
                    <input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="contact@acme.com"
                    />
                </div>

                <div className="form-group">
                    <label>Phone</label>
                    <input
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+1 555-0100"
                    />
                </div>

                <div className="form-group">
                    <label>Budget</label>
                    <input
                        name="budget"
                        type="number"
                        value={formData.budget}
                        onChange={handleChange}
                        placeholder="10000"
                    />
                </div>

                <div className="form-group">
                    <label>Project Details</label>
                    <input
                        name="project"
                        value={formData.project}
                        onChange={handleChange}
                        placeholder="Brief description..."
                    />
                </div>

                <div className="form-group">
                    <label>Role</label>
                    <select name="role" value={formData.role} onChange={handleChange}>
                        <option value="Evaluator">Evaluator</option>
                        <option value="Influencer">Influencer</option>
                        <option value="Decision Maker">Decision Maker</option>
                    </select>
                </div>

                <button type="submit" disabled={isLoading}>
                    {isLoading ? "Submitting..." : "Submit Lead"}
                </button>
            </form>

            {result && (
                <div style={{ marginTop: "20px", padding: "10px", borderRadius: "8px", background: result.success ? "#e6fffa" : "#fff5f5", color: result.success ? "#2c7a7b" : "#c53030" }}>
                    {result.success ? (
                        <>
                            <h3>Lead Created!</h3>
                            <p>Status: <strong>{result.lead.status}</strong></p>
                            <p>Score: {result.lead.score}</p>
                        </>
                    ) : (
                        <p>{result.message}</p>
                    )}
                </div>
            )}
        </div>
    );
}

export default LeadForm;
