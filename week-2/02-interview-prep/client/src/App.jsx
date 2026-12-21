import { useEffect, useState } from "react";
import { api } from "./api.js";
import ProfilePage from "./ProfilePage.jsx";
import PracticePage from "./PracticePage.jsx";
import HistoryPage from "./HistoryPage.jsx";

export default function App() {
  const [tab, setTab] = useState("practice");
  const [profiles, setProfiles] = useState([]);
  const [profileId, setProfileId] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/profiles").then((data) => {
      setProfiles(data);
      if (data[0]) setProfileId(data[0]._id);
    }).catch((e) => setError(e.message));
  }, []);

  function addProfile(profile) {
    setProfiles([profile, ...profiles]);
    setProfileId(profile._id);
    setTab("practice");
  }

  return (
    <div className="page">
      <h1>Interview Prep Workspace</h1>
      <div className="card tabs">
        {["profile", "practice", "history"].map((t) => (
          <button key={t} className={tab === t ? "active" : ""} onClick={() => setTab(t)}>{t}</button>
        ))}
        {tab !== "profile" && (
          <select value={profileId} onChange={(e) => setProfileId(e.target.value)}>
            {profiles.map((p) => (
              <option key={p._id} value={p._id}>{p.role} ({p.experienceLevel}) - {p.topics.join(", ")}</option>
            ))}
          </select>
        )}
        {error && <p className="error">{error}</p>}
      </div>
      {tab === "profile" && <ProfilePage onCreated={addProfile} />}
      {tab === "practice" && profileId && <PracticePage key={profileId} profileId={profileId} />}
      {tab === "history" && profileId && <HistoryPage key={profileId} profileId={profileId} />}
    </div>
  );
}
