import { useEffect, useState } from "react";
import { api } from "./api.js";

export default function App() {
  const [goals, setGoals] = useState([]);
  const [goalId, setGoalId] = useState("");
  const [preview, setPreview] = useState(null);
  const [draft, setDraft] = useState("");
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    api("/api/goals").then((data) => {
      setGoals(data);
      if (data[0]) setGoalId(data[0]._id);
    }).catch((e) => setError(e.message));
  }, []);

  useEffect(() => {
    setPreview(null);
    setDraft("");
    setMessage("");
    setError("");
    if (goalId) api(`/api/plans?goalId=${goalId}`).then(setPlans).catch((e) => setError(e.message));
  }, [goalId]);

  async function generate() {
    setLoading(true);
    setError("");
    setMessage("");
    try {
      const data = await api("/api/plans/preview", { method: "POST", body: { goalId } });
      setPreview(data);
      setDraft(data.generatedPlan);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  async function confirm() {
    setLoading(true);
    setError("");
    try {
      const plan = await api("/api/plans/confirm", {
        method: "POST",
        body: { goalId, goalVersion: preview.goalVersion, generatedPlan: draft, previewId: preview.previewId },
      });
      setPlans([plan, ...plans]);
      setPreview(null);
      setDraft("");
      setMessage("Plan saved");
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  const goal = goals.find((g) => g._id === goalId);

  return (
    <div className="page">
      <h1>StudyPilot Plans</h1>
      <div className="card">
        <label>Study goal: </label>
        <select value={goalId} onChange={(e) => setGoalId(e.target.value)} disabled={loading}>
          {goals.map((g) => (
            <option key={g._id} value={g._id}>{g.title}</option>
          ))}
        </select>
        {goal && (
          <p className="muted">
            Topics: {goal.topics.join(", ")} | Deadline: {goal.deadline.slice(0, 10)} | {goal.hoursPerDay} h/day | {goal.proficiency}
          </p>
        )}
        <button onClick={generate} disabled={!goalId || loading}>
          {preview ? "Regenerate preview" : "Preview plan"}
        </button>
        {loading && <span className="muted">Working...</span>}
        {error && <p className="error">{error}</p>}
        {message && <p className="success">{message}</p>}
      </div>

      {preview && (
        <div className="card">
          <h3>Preview (not saved)</h3>
          <p className="muted">{preview.days} days, {preview.availableHours} hours in total. You can edit before saving.</p>
          <textarea value={draft} onChange={(e) => setDraft(e.target.value)} />
          <p>
            <button onClick={confirm} disabled={loading || !draft.trim()}>Confirm and save</button>
          </p>
        </div>
      )}

      <div className="card">
        <h3>Saved plans ({plans.length})</h3>
        {plans.map((p) => (
          <div key={p._id}>
            <p className="muted">Saved {new Date(p.createdAt).toLocaleString()} | source: {p.source}</p>
            <pre>{p.generatedPlan}</pre>
          </div>
        ))}
      </div>
    </div>
  );
}
