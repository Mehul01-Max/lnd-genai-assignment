import express from "express";
import { llm } from "./llmClient.js";
import { evaluatorInstructions, buildUserMessage } from "./prompt.js";
import { extractText } from "./utils.js";

const app = express();
app.use(express.json());

const requiredFields = ["topic", "difficulty", "question", "candidateAnswer"];

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

app.post("/interview/evaluate", async (req, res) => {
  const body = req.body ?? {};

  const invalidFields = requiredFields.filter((field) => !isNonEmptyString(body[field]));

  if (invalidFields.length > 0) {
    return res.status(400).json({
      error: `These fields must be non-empty strings: ${invalidFields.join(", ")}`,
    });
  }

  try {
    const result = await llm.invoke([
      { role: "system", content: evaluatorInstructions },
      {
        role: "user",
        content: buildUserMessage({
          topic: body.topic.trim(),
          difficulty: body.difficulty.trim(),
          question: body.question.trim(),
          candidateAnswer: body.candidateAnswer.trim(),
        }),
      },
    ]);

    const reply = extractText(result.content);

    if (!reply) {
      return res.status(502).json({ error: "AI service returned an empty answer" });
    }

    return res.json({ response: reply });
  } catch (error) {
    console.error("LangChain call failed:", error.message);
    return res.status(502).json({ error: "AI service failed" });
  }
});

app.use((err, req, res, next) => {
  res.status(400).json({ error: "Invalid JSON body" });
});

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
  console.log(`Interview evaluator API running on port ${PORT}`);
});
