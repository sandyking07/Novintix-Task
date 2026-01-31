import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import LeadForm from "./components/LeadForm";
import Opportunities from "./pages/Opportunities";
import Tasks from "./pages/Tasks";

function App() {
  return (
    <Router>
      <div style={{ padding: "20px" }}>
        <h1 style={{ marginBottom: "1rem" }}>Novintix CRM</h1>

        <nav className="navbar">
          <Link to="/" className="nav-link">Capture Lead</Link>
          <Link to="/opportunities" className="nav-link">Opportunities</Link>
          <Link to="/tasks" className="nav-link">Tasks</Link>
        </nav>

        <Routes>
          <Route path="/" element={<LeadForm />} />
          <Route path="/opportunities" element={<Opportunities />} />
          <Route path="/tasks" element={<Tasks />} />
        </Routes>
      </div>
    </Router>
  );
}

const styles = {
  container: {
    padding: "20px",
    maxWidth: "600px",
    margin: "auto"
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px"
  },
  button: {
    padding: "10px 20px",
    marginTop: "10px",
    cursor: "pointer"
  },
  card: {
    marginTop: "30px",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    backgroundColor: "#ffffff",
    textAlign: "left"
  }
};

export default App;
