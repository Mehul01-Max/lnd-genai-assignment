import { useEffect, useState } from "react";
import { api } from "./api.js";

export default function ReviewPanel({ submission, onApproved }) {
  const [reviews, setReviews] = useState([]);
  const [edits, setEdits] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api(`/api/submissions/${submission._id}/reviews`).then(setReviews).catch((e) => setError(e.message));
  }, [submission._id]);

  async function run(action) {
    setLoading(true);
    setError("");
    try {
      await action();
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  const generate = () => run(async () => {
    const review = await api(`/api/submissions/${submission._id}/reviews`, { method: "POST" });
    setReviews([review, ...reviews]);
  });

  const approve = (review) => run(async () => {
    const finalFeedback = edits[review._id] ?? review.draftFeedback;
    const updated = await api(`/api/reviews/${review._id}/approve`, { method: "PATCH", body: { finalFeedback } });
    setReviews(reviews.map((r) => (r._id === updated._id ? updated : r)));
    onApproved();
  });

  return (
    <>
      <div className="card">
        <h3>{submission.projectName}</h3>
        <p className="muted">Rubric: {submission.rubricId?.title}</p>
        <p>{submission.summary}</p>
        <pre>{submission.codeExcerpt || "(no code provided)"}</pre>
        <button onClick={generate} disabled={loading}>Generate AI draft review</button>
        {loading && <span className="muted">Working...</span>}
        {error && <p className="error">{error}</p>}
      </div>
      {reviews.map((r) => (
        <div className="card" key={r._id}>
          <p><span className={`badge ${r.status}`}>{r.status}</span> <span className="muted">{new Date(r.createdAt).toLocaleString()}</span></p>
          {r.status === "draft" ? (
            <>
              <p className="muted">AI draft. Edit if needed, then approve.</p>
              <textarea value={edits[r._id] ?? r.draftFeedback} onChange={(e) => setEdits({ ...edits, [r._id]: e.target.value })} />
              <p><button onClick={() => approve(r)} disabled={loading}>Approve feedback</button></p>
            </>
          ) : (
            <>
              <h4>Instructor-approved feedback</h4>
              <pre>{r.finalFeedback}</pre>
              <details>
                <summary className="muted">Original AI draft</summary>
                <pre>{r.draftFeedback}</pre>
              </details>
            </>
          )}
        </div>
      ))}
    </>
  );
}
