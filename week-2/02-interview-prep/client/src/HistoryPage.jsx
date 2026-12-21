import { useEffect, useState } from "react";
import { api } from "./api.js";

export default function HistoryPage({ profileId }) {
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api(`/api/profiles/${profileId}/reviews`).then(setReviews).catch((e) => setError(e.message));
  }, [profileId]);

  return (
    <div className="card">
      <h3>Feedback history ({reviews.length})</h3>
      {error && <p className="error">{error}</p>}
      {reviews.map((r) => (
        <div key={r._id}>
          <p><b>Q:</b> {r.question}</p>
          <p><b>Your answer:</b> {r.answer}</p>
          <pre>{r.feedback}</pre>
          <p className="muted">{new Date(r.createdAt).toLocaleString()}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}
