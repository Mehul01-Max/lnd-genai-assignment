import { useState } from "react";
import { api } from "./api.js";

export default function PracticePage({ profileId }) {
  const [count, setCount] = useState(5);
  const [questions, setQuestions] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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
    const set = await api("/api/practice/generate", { method: "POST", body: { profileId, questionCount: Number(count) } });
    setQuestions(set.questionsText);
  });

  const review = () => run(async () => {
    const saved = await api("/api/practice/review", { method: "POST", body: { profileId, question, answer } });
    setFeedback(saved.feedback);
  });

  return (
    <>
      <div className="card">
        <h3>Generate questions</h3>
        <div className="row">
          <input type="number" min="1" max="10" value={count} onChange={(e) => setCount(e.target.value)} />
          <button onClick={generate} disabled={loading}>Generate</button>
        </div>
        {questions && <pre>{questions}</pre>}
      </div>
      <div className="card">
        <h3>Answer a question</h3>
        <div className="row">
          <input placeholder="Question" value={question} onChange={(e) => setQuestion(e.target.value)} />
        </div>
        <textarea className="small" placeholder="Your answer" value={answer} onChange={(e) => setAnswer(e.target.value)} />
        <p><button onClick={review} disabled={loading}>Get feedback</button></p>
        {feedback && <pre>{feedback}</pre>}
      </div>
      {loading && <p className="muted">Waiting for AI...</p>}
      {error && <p className="error">{error}</p>}
    </>
  );
}
