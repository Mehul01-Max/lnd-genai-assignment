import express from "express";
import { agent } from "./agent.js";
import { extractText, logToolCalls } from "./utils.js";

const app = express();
app.use(express.json());

app.post("/helpdesk/chat", async (req, res) => {
  const { prompt } = req.body ?? {};

  if (typeof prompt !== "string" || !prompt.trim()) {
    return res.status(400).json({ error: "A non-empty prompt is required" });
  }

  try {
    const result = await agent.invoke({
      messages: [{ role: "user", content: prompt.trim() }],
    });

    logToolCalls(result.messages);

    const reply = extractText(result.messages.at(-1)?.content);

    if (!reply) {
      return res.status(502).json({ error: "AI service returned an empty answer" });
    }

    return res.json({ response: reply });
  } catch (error) {
    console.error("Agent call failed:", error.message);
    return res.status(502).json({ error: "AI service failed" });
  }
});

app.use((err, req, res, next) => {
  res.status(400).json({ error: "Invalid JSON body" });
});

const PORT = process.env.PORT || 3004;

app.listen(PORT, () => {
  console.log(`University helpdesk API running on port ${PORT}`);
});
