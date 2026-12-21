import { useState } from "react";
import { api } from "./api.js";

export default function ProfilePage({ onCreated }) {
  const [role, setRole] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("Beginner");
  const [topics, setTopics] = useState("");
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    setError("");
    try {
      const profile = await api("/api/profiles", {
        method: "POST",
        body: { role, experienceLevel, topics: topics.split(",").map((t) => t.trim()).filter(Boolean) },
      });
      onCreated(profile);
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <form className="card" onSubmit={submit}>
      <h3>New profile</h3>
      <div className="row">
        <input placeholder="Role" value={role} onChange={(e) => setRole(e.target.value)} />
        <select value={experienceLevel} onChange={(e) => setExperienceLevel(e.target.value)}>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
      </div>
      <div className="row">
        <input placeholder="Topics, comma separated" value={topics} onChange={(e) => setTopics(e.target.value)} />
      </div>
      <button>Create profile</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
