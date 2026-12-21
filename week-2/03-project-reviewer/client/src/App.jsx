import { useEffect, useState } from "react";
import { api } from "./api.js";
import ReviewPanel from "./ReviewPanel.jsx";

export default function App() {
  const [submissions, setSubmissions] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [error, setError] = useState("");

  function loadSubmissions() {
    api("/api/submissions").then(setSubmissions).catch((e) => setError(e.message));
  }

  useEffect(loadSubmissions, []);

  const selected = submissions.find((s) => s._id === selectedId);

  return (
    <div className="page" style={{ maxWidth: 1200 }}>
      <h1>Project Review Dashboard</h1>
      {error && <p className="error">{error}</p>}
      <div className="layout">
        <div className="card">
          <h3>Submissions</h3>
          {submissions.map((s) => (
            <div key={s._id} className={`item ${s._id === selectedId ? "active" : ""}`} onClick={() => setSelectedId(s._id)}>
              <div>{s.projectName}</div>
              <span className={`badge ${s.status}`}>{s.status}</span>
            </div>
          ))}
        </div>
        <div>
          {selected ? (
            <ReviewPanel key={selected._id} submission={selected} onApproved={loadSubmissions} />
          ) : (
            <div className="card muted">Select a submission</div>
          )}
        </div>
      </div>
    </div>
  );
}
