import express from "express";
import { agent } from "./agent.js";
import { extractText, logToolCalls } from "./utils.js";

const app = express();
app.use(express.json());

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isStringArray(value) {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

app.post("/career/analyze", async (req, res) => {
  const { targetRole, currentSkills, experienceLevel, location } = req.body ?? {};

  if (!isNonEmptyString(targetRole) || !isNonEmptyString(experienceLevel) || !isNonEmptyString(location)) {
    return res.status(400).json({
      error: "targetRole, experienceLevel and location must be non-empty strings",
    });
  }

  if (!isStringArray(currentSkills)) {
    return res.status(400).json({
      error: "currentSkills must be an array of strings (it can be empty)",
    });
  }

  const skillsText = currentSkills.length > 0 ? currentSkills.join(", ") : "None (complete beginner)";

  const userMessage = `Student profile:
Target role: ${targetRole.trim()}
Current skills: ${skillsText}
Experience level: ${experienceLevel.trim()}
Location: ${location.trim()}

Research current requirements for this role in this location and create the career analysis.`;

  try {
    const result = await agent.invoke({
      messages: [{ role: "user", content: userMessage }],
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

const PORT = process.env.PORT || 3003;

app.listen(PORT, () => {
  console.log(`Career research API running on port ${PORT}`);
});
