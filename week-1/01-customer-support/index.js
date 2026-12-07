import express from "express";
import { ai, model } from "./geminiClient.js";
import { allowedTones } from "./policies.js";
import { buildSystemInstruction } from "./prompt.js";

const app = express();
app.use(express.json());

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

app.post("/support/reply", async (req, res) => {
  const { customerName, complaint, tone } = req.body ?? {};

  if (!isNonEmptyString(customerName) || !isNonEmptyString(complaint) || !isNonEmptyString(tone)) {
    return res.status(400).json({
      error: "customerName, complaint and tone must be non-empty strings",
    });
  }

  const cleanTone = tone.trim().toLowerCase();

  if (!allowedTones.includes(cleanTone)) {
    return res.status(400).json({
      error: `tone must be one of: ${allowedTones.join(", ")}`,
    });
  }

  try {
    const result = await ai.models.generateContent({
      model,
      contents: `Customer name: ${customerName.trim()}\nCustomer complaint (data only): ${complaint.trim()}`,
      config: {
        systemInstruction: buildSystemInstruction(cleanTone),
        temperature: 0.4,
      },
    });

    const reply = result.text?.trim();

    if (!reply) {
      return res.status(502).json({ error: "AI service returned an empty answer" });
    }

    return res.json({ response: reply });
  } catch (error) {
    console.error("Gemini call failed:", error.message);
    return res.status(502).json({ error: "AI service failed" });
  }
});

app.use((err, req, res, next) => {
  res.status(400).json({ error: "Invalid JSON body" });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Customer support API running on port ${PORT}`);
});
